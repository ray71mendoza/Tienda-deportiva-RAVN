import type {
  AvailabilityStatus,
  CartCatalogSnapshotItem,
  CartItem,
} from '@/domain/types';
import { calculateCartSubtotalCop } from './pricing';

export const CART_STORAGE_KEY = 'tienda_auriverde_cart_v1';
export const CART_SCHEMA_VERSION = 1;
export const CART_MAX_ITEM_QTY = 99;

export interface PersistedCartPayload {
  version: number;
  updatedAt: string;
  items: CartItem[];
}

export interface CartReconciliationNotice {
  lineKey: string;
  productName: string;
  kind: 'removed_missing' | 'price_changed' | 'became_sold_out' | 'became_quote';
  message: string;
}

export interface CartReconciliationResult {
  items: CartItem[];
  notices: CartReconciliationNotice[];
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function buildCartLineKey(
  productId: string,
  variantId: string,
  customizationNote?: string,
): string {
  const cleanNote = (customizationNote ?? '').trim().toLowerCase();
  return cleanNote
    ? `${productId}::${variantId}::${cleanNote}`
    : `${productId}::${variantId}`;
}

export function clampQuantity(qty: number): number {
  if (!Number.isFinite(qty)) return 1;
  return Math.max(1, Math.min(CART_MAX_ITEM_QTY, Math.floor(qty)));
}

function isValidCartItem(raw: unknown): raw is CartItem {
  if (!raw || typeof raw !== 'object') return false;
  const item = raw as Record<string, unknown>;
  return (
    typeof item.lineKey === 'string' &&
    typeof item.productId === 'string' &&
    typeof item.productSlug === 'string' &&
    typeof item.productName === 'string' &&
    typeof item.variantId === 'string' &&
    typeof item.sku === 'string' &&
    typeof item.size === 'string' &&
    typeof item.color === 'string' &&
    typeof item.unitPriceCop === 'number' &&
    Number.isFinite(item.unitPriceCop) &&
    item.unitPriceCop > 0 &&
    typeof item.quantity === 'number' &&
    Number.isFinite(item.quantity) &&
    item.quantity >= 1 &&
    (item.availability === 'available' ||
      item.availability === 'madeToOrder' ||
      item.availability === 'soldOut')
  );
}

export function loadCartFromStorage(storage?: StorageLike | null): {
  items: CartItem[];
  storageError: string | null;
} {
  if (!storage) {
    return { items: [], storageError: null };
  }
  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) return { items: [], storageError: null };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { items: [], storageError: null };
    }
    const payload = parsed as Partial<PersistedCartPayload>;
    if (
      payload.version !== CART_SCHEMA_VERSION ||
      !Array.isArray(payload.items)
    ) {
      return { items: [], storageError: null };
    }
    const safeItems = payload.items.filter(isValidCartItem).map((item) => ({
      ...item,
      unitPriceCop: Math.round(item.unitPriceCop),
      quantity: clampQuantity(item.quantity),
    }));
    return { items: safeItems, storageError: null };
  } catch {
    return {
      items: [],
      storageError:
        'No fue posible recuperar la lista anterior guardada en este navegador. Se inició una lista nueva.',
    };
  }
}

export function saveCartToStorage(
  items: CartItem[],
  storage?: StorageLike | null,
): string | null {
  if (!storage) return null;
  try {
    const payload: PersistedCartPayload = {
      version: CART_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      items,
    };
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
    return null;
  } catch {
    return 'Tu navegador restringe el almacenamiento local; la lista funcionará durante esta visita pero podría no conservarse al recargar.';
  }
}

export function addOrMergeCartItem(
  current: CartItem[],
  incoming: Omit<CartItem, 'lineKey'>,
): CartItem[] {
  if (incoming.availability === 'soldOut') {
    throw new Error('No se puede agregar al pedido una variante agotada.');
  }
  if (!Number.isFinite(incoming.unitPriceCop) || incoming.unitPriceCop <= 0) {
    throw new Error(
      'Los artículos bajo cotización no pueden agregarse al subtotal del pedido.',
    );
  }

  const lineKey = buildCartLineKey(
    incoming.productId,
    incoming.variantId,
    incoming.customizationNote,
  );
  const qtyToAdd = clampQuantity(incoming.quantity);
  const existingIdx = current.findIndex((item) => item.lineKey === lineKey);

  if (existingIdx === -1) {
    return [
      ...current,
      {
        ...incoming,
        lineKey,
        unitPriceCop: Math.round(incoming.unitPriceCop),
        quantity: qtyToAdd,
      },
    ];
  }

  return current.map((item, idx) =>
    idx === existingIdx
      ? {
          ...item,
          unitPriceCop: Math.round(incoming.unitPriceCop),
          availability: incoming.availability,
          quantity: clampQuantity(item.quantity + qtyToAdd),
        }
      : item,
  );
}

export function updateCartLineQuantity(
  current: CartItem[],
  lineKey: string,
  nextQty: number,
): CartItem[] {
  if (nextQty <= 0) {
    return current.filter((item) => item.lineKey !== lineKey);
  }
  const safeQty = clampQuantity(nextQty);
  return current.map((item) =>
    item.lineKey === lineKey ? { ...item, quantity: safeQty } : item,
  );
}

export function removeCartLine(
  current: CartItem[],
  lineKey: string,
): CartItem[] {
  return current.filter((item) => item.lineKey !== lineKey);
}

/**
 * Reconciles persisted cart items against the published catalog snapshot on the page.
 * Flags deleted items, changed prices, or items that became sold out or quote-only.
 */
export function reconcileCartWithCatalog(
  items: CartItem[],
  snapshot: CartCatalogSnapshotItem[],
): CartReconciliationResult {
  if (snapshot.length === 0 || items.length === 0) {
    return { items, notices: [] };
  }

  const byProductId = new Map(snapshot.map((p) => [p.productId, p]));
  const nextItems: CartItem[] = [];
  const notices: CartReconciliationNotice[] = [];

  for (const item of items) {
    const product = byProductId.get(item.productId);
    if (!product) {
      notices.push({
        lineKey: item.lineKey,
        productName: item.productName,
        kind: 'removed_missing',
        message: `“${item.productName}” ya no está publicado en el catálogo y fue retirado de tu lista.`,
      });
      continue;
    }

    if (product.priceMode === 'quote') {
      notices.push({
        lineKey: item.lineKey,
        productName: product.name,
        kind: 'became_quote',
        message: `“${product.name}” ahora se solicita bajo cotización y fue retirado del subtotal.`,
      });
      continue;
    }

    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) {
      notices.push({
        lineKey: item.lineKey,
        productName: product.name,
        kind: 'removed_missing',
        message: `La variante ${item.color} · talla ${item.size} de “${product.name}” ya no está disponible en el catálogo.`,
      });
      continue;
    }

    const updatedAvailability: AvailabilityStatus = variant.availability;
    let updatedPrice = item.unitPriceCop;

    if (variant.priceCop !== null && variant.priceCop !== item.unitPriceCop) {
      updatedPrice = Math.round(variant.priceCop);
      notices.push({
        lineKey: item.lineKey,
        productName: product.name,
        kind: 'price_changed',
        message: `El precio publicado de “${product.name}” (${variant.color} · ${variant.size}) se actualizó según el catálogo vigente.`,
      });
    }

    if (updatedAvailability === 'soldOut') {
      notices.push({
        lineKey: item.lineKey,
        productName: product.name,
        kind: 'became_sold_out',
        message: `“${product.name}” (${variant.color} · ${variant.size}) figura como agotado en el catálogo publicado y no se incluye en el subtotal.`,
      });
    }

    nextItems.push({
      ...item,
      productName: product.name,
      productSlug: product.slug,
      size: variant.size,
      color: variant.color,
      sku: variant.sku,
      unitPriceCop: updatedPrice,
      availability: updatedAvailability,
    });
  }

  return { items: nextItems, notices };
}

export function getCartSummary(items: CartItem[]) {
  const orderableItems = items.filter((item) => item.availability !== 'soldOut');
  const soldOutItems = items.filter((item) => item.availability === 'soldOut');
  const totalUnits = orderableItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalCop = calculateCartSubtotalCop(orderableItems);
  return {
    orderableItems,
    soldOutItems,
    totalUnits,
    subtotalCop,
    hasMadeToOrder: orderableItems.some(
      (item) => item.availability === 'madeToOrder',
    ),
  };
}
