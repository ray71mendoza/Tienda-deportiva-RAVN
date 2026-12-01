import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CartCatalogSnapshotItem, CartItem } from '@/domain/types';
import {
  addOrMergeCartItem,
  CART_STORAGE_KEY,
  getCartSummary,
  loadCartFromStorage,
  reconcileCartWithCatalog,
  removeCartLine,
  saveCartToStorage,
  updateCartLineQuantity,
  type CartReconciliationNotice,
} from '@/lib/cart';

const CART_CHANGE_EVENT = 'tienda-auriverde-cart-change';
const CART_DRAWER_EVENT = 'tienda-auriverde-cart-drawer';

function getBrowserStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function emitCartDrawerState(open: boolean) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(CART_DRAWER_EVENT, { detail: { open } }),
  );
}

export function subscribeCartDrawerState(
  handler: (open: boolean) => void,
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<{ open: boolean }>;
    handler(Boolean(custom.detail?.open));
  };
  window.addEventListener(CART_DRAWER_EVENT, listener);
  return () => window.removeEventListener(CART_DRAWER_EVENT, listener);
}

export function useCartStore(catalogSnapshot?: CartCatalogSnapshotItem[]) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [reconciliationNotices, setReconciliationNotices] = useState<
    CartReconciliationNotice[]
  >([]);
  const [lastClearedSnapshot, setLastClearedSnapshot] = useState<
    CartItem[] | null
  >(null);

  const syncFromStorage = useCallback(() => {
    const storage = getBrowserStorage();
    const { items: loaded, storageError } = loadCartFromStorage(storage);
    if (storageError) {
      setStorageWarning(storageError);
    }

    if (catalogSnapshot && catalogSnapshot.length > 0 && loaded.length > 0) {
      const reconciled = reconcileCartWithCatalog(loaded, catalogSnapshot);
      setItems(reconciled.items);
      if (reconciled.notices.length > 0) {
        setReconciliationNotices(reconciled.notices);
        saveCartToStorage(reconciled.items, storage);
      }
    } else {
      setItems(loaded);
    }
    setHydrated(true);
  }, [catalogSnapshot]);

  useEffect(() => {
    syncFromStorage();

    const onLocalChange = () => syncFromStorage();
    const onStorageEvent = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY || e.key === null) {
        syncFromStorage();
      }
    };

    window.addEventListener(CART_CHANGE_EVENT, onLocalChange);
    window.addEventListener('storage', onStorageEvent);
    return () => {
      window.removeEventListener(CART_CHANGE_EVENT, onLocalChange);
      window.removeEventListener('storage', onStorageEvent);
    };
  }, [syncFromStorage]);

  const commit = useCallback((nextItems: CartItem[]) => {
    setItems(nextItems);
    const storage = getBrowserStorage();
    const warn = saveCartToStorage(nextItems, storage);
    setStorageWarning(warn);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(CART_CHANGE_EVENT));
    }
  }, []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, 'lineKey'>) => {
      const storage = getBrowserStorage();
      const { items: latest } = loadCartFromStorage(storage);
      const next = addOrMergeCartItem(latest, incoming);
      setLastClearedSnapshot(null);
      commit(next);
    },
    [commit],
  );

  const setQuantity = useCallback(
    (lineKey: string, qty: number) => {
      const next = updateCartLineQuantity(items, lineKey, qty);
      commit(next);
    },
    [items, commit],
  );

  const removeItem = useCallback(
    (lineKey: string) => {
      const next = removeCartLine(items, lineKey);
      commit(next);
    },
    [items, commit],
  );

  const clearCart = useCallback(() => {
    if (items.length === 0) return;
    setLastClearedSnapshot(items);
    commit([]);
  }, [items, commit]);

  const restoreClearedCart = useCallback(() => {
    if (!lastClearedSnapshot || lastClearedSnapshot.length === 0) return;
    commit(lastClearedSnapshot);
    setLastClearedSnapshot(null);
  }, [lastClearedSnapshot, commit]);

  const dismissNotices = useCallback(() => {
    setReconciliationNotices([]);
  }, []);

  const summary = useMemo(() => getCartSummary(items), [items]);

  return {
    items,
    hydrated,
    storageWarning,
    reconciliationNotices,
    lastClearedSnapshot,
    summary,
    addItem,
    setQuantity,
    removeItem,
    clearCart,
    restoreClearedCart,
    dismissNotices,
  };
}
