import { describe, expect, it } from 'vitest';
import {
  addOrMergeCartItem,
  CART_STORAGE_KEY,
  getCartSummary,
  loadCartFromStorage,
  reconcileCartWithCatalog,
  removeCartLine,
  saveCartToStorage,
  updateCartLineQuantity,
  type StorageLike,
} from '@/lib/cart';
import type { CartCatalogSnapshotItem } from '@/domain/types';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe('Cart persistence, merging, COP totals, and catalog reconciliation', () => {
  const baseLine = {
    productId: 'prod-cam-tribuna-01',
    productSlug: 'camiseta-futbolera-tribuna-caribe',
    productName: 'Camiseta futbolera Tribuna Caribe',
    variantId: 'v-trib-vd-m',
    sku: 'TA-TC-VD-M',
    size: 'M',
    color: 'Verde Estadio',
    unitPriceCop: 78000,
    quantity: 1,
    availability: 'available' as const,
    imageUrl: '/images/catalog/prod-jersey-auriverde.svg',
    imageAlt: 'Camiseta',
  };

  it('merges identical product+variant lines and keeps different variants separate', () => {
    let items = addOrMergeCartItem([], baseLine);
    items = addOrMergeCartItem(items, { ...baseLine, quantity: 2 });
    items = addOrMergeCartItem(items, {
      ...baseLine,
      variantId: 'v-trib-vd-l',
      sku: 'TA-TC-VD-L',
      size: 'L',
      quantity: 1,
    });

    expect(items).toHaveLength(2);
    expect(items[0]?.quantity).toBe(3);
    expect(items[1]?.quantity).toBe(1);

    const summary = getCartSummary(items);
    expect(summary.totalUnits).toBe(4);
    expect(summary.subtotalCop).toBe(312000);
  });

  it('rejects sold-out or zero-price additions', () => {
    expect(() =>
      addOrMergeCartItem([], { ...baseLine, availability: 'soldOut' }),
    ).toThrow(/agotada/i);

    expect(() =>
      addOrMergeCartItem([], { ...baseLine, unitPriceCop: 0 }),
    ).toThrow(/cotización/i);
  });

  it('updates quantities, removes lines, and handles persistence + malformed JSON gracefully', () => {
    const storage = createMemoryStorage();
    let items = addOrMergeCartItem([], baseLine);
    items = updateCartLineQuantity(items, items[0]!.lineKey, 5);
    expect(items[0]?.quantity).toBe(5);

    saveCartToStorage(items, storage);
    const loaded = loadCartFromStorage(storage);
    expect(loaded.items).toHaveLength(1);
    expect(loaded.items[0]?.quantity).toBe(5);

    // Malformed storage recovers gracefully
    storage.setItem(CART_STORAGE_KEY, '{corrupt json!!!');
    const recovered = loadCartFromStorage(storage);
    expect(recovered.items).toEqual([]);
    expect(recovered.storageError).toBeTruthy();

    // Removing line yields empty list
    expect(removeCartLine(items, items[0]!.lineKey)).toEqual([]);
  });

  it('reconciles price updates, sold-out transitions, and removed products against published catalog', () => {
    const initial = addOrMergeCartItem(
      addOrMergeCartItem([], baseLine),
      {
        ...baseLine,
        productId: 'prod-deleted',
        productSlug: 'deleted',
        productName: 'Producto Retirado',
        variantId: 'v-del',
        sku: 'DEL-1',
      },
    );

    const snapshot: CartCatalogSnapshotItem[] = [
      {
        productId: 'prod-cam-tribuna-01',
        slug: 'camiseta-futbolera-tribuna-caribe',
        name: 'Camiseta futbolera Tribuna Caribe',
        priceMode: 'fixed',
        variants: [
          {
            id: 'v-trib-vd-m',
            sku: 'TA-TC-VD-M',
            size: 'M',
            color: 'Verde Estadio',
            priceCop: 82000,
            availability: 'soldOut',
          },
        ],
      },
    ];

    const result = reconcileCartWithCatalog(initial, snapshot);
    expect(result.items).toHaveLength(1);
    expect(result.items[0]?.unitPriceCop).toBe(82000);
    expect(result.items[0]?.availability).toBe('soldOut');
    expect(result.notices.map((n) => n.kind)).toEqual([
      'price_changed',
      'became_sold_out',
      'removed_missing',
    ]);

    // Sold-out reconciled line is excluded from active subtotal
    const summary = getCartSummary(result.items);
    expect(summary.subtotalCop).toBe(0);
    expect(summary.totalUnits).toBe(0);
  });
});
