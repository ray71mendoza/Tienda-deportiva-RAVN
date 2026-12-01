import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartCatalogSnapshotItem } from '@/domain/types';
import { availabilityLabel, formatCop } from '@/lib/format';
import { buildCartWhatsAppPayload } from '@/lib/whatsapp';
import {
  emitCartDrawerState,
  subscribeCartDrawerState,
  useCartStore,
} from './useCartStore';

interface CartDrawerProps {
  siteUrl: string;
  whatsappNumber?: string;
  isDemoPreview: boolean;
  catalogSnapshot?: CartCatalogSnapshotItem[];
}

export default function CartDrawer({
  siteUrl,
  whatsappNumber,
  isDemoPreview,
  catalogSnapshot,
}: CartDrawerProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const {
    items,
    summary,
    storageWarning,
    reconciliationNotices,
    lastClearedSnapshot,
    setQuantity,
    removeItem,
    clearCart,
    restoreClearedCart,
    dismissNotices,
  } = useCartStore(catalogSnapshot);

  useEffect(() => {
    return subscribeCartDrawerState((nextOpen) => {
      if (nextOpen) {
        openerRef.current = document.activeElement as HTMLElement | null;
      }
      setOpen(nextOpen);
      if (!nextOpen) {
        setConfirmClear(false);
      }
    });
  }, []);

  // Focus trap, Escape key, body scroll lock, and focus restoration
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = drawerRef.current;
    const focusables = container?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        emitCartDrawerState(false);
        return;
      }
      if (event.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus();
    };
  }, [open]);

  const waPayload = useMemo(
    () =>
      buildCartWhatsAppPayload({
        items,
        siteUrl,
        whatsappNumber,
        isDemoPreview,
      }),
    [items, siteUrl, whatsappNumber, isDemoPreview],
  );

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(waPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback: user can copy manually from /carrito
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-[1px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) emitCartDrawerState(false);
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="flex h-full w-full max-w-md flex-col bg-[#f7f6f0] text-[#111511] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#d9d8ce] bg-[#111511] px-5 py-4 text-[#f7f6f0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#f2cd24]" aria-hidden="true" />
            <div>
              <h2
                id="cart-drawer-title"
                className="font-display text-2xl font-bold uppercase leading-none tracking-wide"
              >
                Tu lista de pedido
              </h2>
              <p className="mt-0.5 text-xs text-[#d2d5ce]">
                {summary.totalUnits}{' '}
                {summary.totalUnits === 1 ? 'unidad' : 'unidades'} · No confirma compra automática
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => emitCartDrawerState(false)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-[#f7f6f0] hover:bg-white/10"
            aria-label="Cerrar lista de pedido"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Notices */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {storageWarning && (
            <div
              role="status"
              className="mb-4 rounded-sm border border-[#d9b84a] bg-[#fcf6d8] p-3 text-xs text-[#574000]"
            >
              {storageWarning}
            </div>
          )}

          {reconciliationNotices.length > 0 && (
            <div
              role="status"
              className="mb-4 rounded-sm border border-[#d9b84a] bg-[#fcf6d8] p-3 text-xs text-[#4d3800]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Actualizamos tu lista según el catálogo publicado:</p>
                    <ul className="mt-1 list-disc space-y-1 pl-4">
                      {reconciliationNotices.map((notice) => (
                        <li key={`${notice.lineKey}-${notice.kind}`}>{notice.message}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={dismissNotices}
                  className="text-xs font-bold underline"
                >
                  Entendido
                </button>
              </div>
            </div>
          )}

          {lastClearedSnapshot && items.length === 0 && (
            <div
              role="status"
              className="mb-4 flex items-center justify-between gap-3 rounded-sm border border-[#b9b9ad] bg-white p-3 text-sm"
            >
              <span>Vaciaste tu lista de pedido.</span>
              <button
                type="button"
                onClick={restoreClearedCart}
                className="font-bold text-[#125c36] underline"
              >
                Deshacer
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f2ec] text-[#125c36]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl font-bold uppercase text-[#111511]">
                Tu lista está vacía
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#565d54]">
                Agrega camisetas, pilusos, banderas o accesorios para armar tu solicitud de pedido por WhatsApp.
              </p>
              <a
                href="/tienda"
                onClick={() => emitCartDrawerState(false)}
                className="btn-green mt-6"
              >
                Explorar la tienda
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#d9d8ce]">
              {items.map((item) => {
                const isSoldOut = item.availability === 'soldOut';
                return (
                  <li key={item.lineKey} className="flex gap-3.5 py-4">
                    <a
                      href={`/productos/${item.productSlug}`}
                      onClick={() => emitCartDrawerState(false)}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-sm border border-[#d9d8ce] bg-[#efeee6]"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        width={80}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    </a>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <a
                            href={`/productos/${item.productSlug}`}
                            onClick={() => emitCartDrawerState(false)}
                            className="text-sm font-bold leading-snug text-[#111511] hover:text-[#125c36]"
                          >
                            {item.productName}
                          </a>
                          <button
                            type="button"
                            onClick={() => removeItem(item.lineKey)}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#565d54] hover:bg-[#efeee6] hover:text-[#8c1d18]"
                            aria-label={`Quitar ${item.productName} de la lista`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-[#565d54]">
                          Color: {item.color} · Talla: {item.size}
                        </p>
                        {item.availability !== 'available' && (
                          <span
                            className={`mt-1 inline-block rounded-xs px-2 py-0.5 text-[11px] font-bold ${
                              isSoldOut
                                ? 'bg-[#ecece6] text-[#4c514a]'
                                : 'bg-[#fdf2cc] text-[#6a4c00]'
                            }`}
                          >
                            {availabilityLabel(item.availability)}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        {!isSoldOut ? (
                          <div className="inline-flex items-center rounded-sm border border-[#b9b9ad] bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.lineKey, item.quantity - 1)
                              }
                              className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#efeee6]"
                              aria-label={`Disminuir cantidad de ${item.productName}`}
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span
                              className="min-w-[2rem] text-center text-sm font-bold"
                              aria-label="Cantidad"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.lineKey, item.quantity + 1)
                              }
                              className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#efeee6]"
                              aria-label={`Aumentar cantidad de ${item.productName}`}
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs font-medium text-[#8c1d18]">
                            No sumado al subtotal
                          </span>
                        )}

                        <span className="text-sm font-extrabold text-[#111511]">
                          {formatCop(item.unitPriceCop * item.quantity, false)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#d9d8ce] bg-white px-5 py-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#565d54]">
                Subtotal estimado de productos
              </span>
              <span className="font-display text-2xl font-bold text-[#111511]">
                {formatCop(summary.subtotalCop)}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#565d54]">
              No incluye envío ni personalizaciones adicionales. Disponibilidad y pago se confirman directamente por WhatsApp.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {waPayload.isConfigured && waPayload.url && summary.orderableItems.length > 0 ? (
                <a
                  href={waPayload.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Pedir por WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  disabled={summary.orderableItems.length === 0}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Mensaje de pedido copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copiar mensaje de pedido
                    </>
                  )}
                </button>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <a
                  href="/carrito"
                  onClick={() => emitCartDrawerState(false)}
                  className="text-sm font-bold text-[#125c36] underline underline-offset-4 hover:text-[#0c4226]"
                >
                  Ver lista completa y mensaje
                </a>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="text-xs font-semibold text-[#565d54] hover:text-[#8c1d18]"
                  >
                    Vaciar lista
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        clearCart();
                        setConfirmClear(false);
                      }}
                      className="font-bold text-[#8c1d18] underline"
                    >
                      Confirmar vaciado
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="text-[#565d54]"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
