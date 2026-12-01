import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import type { CartCatalogSnapshotItem } from '@/domain/types';
import { useCartStore } from './useCartStore';
import { availabilityLabel, formatCop } from '@/lib/format';
import { buildCartWhatsAppPayload } from '@/lib/whatsapp';

interface CartPageViewProps {
  siteUrl: string;
  whatsappNumber?: string;
  isDemoPreview: boolean;
  catalogSnapshot: CartCatalogSnapshotItem[];
}

export default function CartPageView({
  siteUrl,
  whatsappNumber,
  isDemoPreview,
  catalogSnapshot,
}: CartPageViewProps) {
  const [customerNote, setCustomerNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const {
    items,
    hydrated,
    storageWarning,
    reconciliationNotices,
    lastClearedSnapshot,
    summary,
    setQuantity,
    removeItem,
    clearCart,
    restoreClearedCart,
    dismissNotices,
  } = useCartStore(catalogSnapshot);

  const waPayload = useMemo(
    () =>
      buildCartWhatsAppPayload({
        items,
        siteUrl,
        whatsappNumber,
        customerNote,
        isDemoPreview,
      }),
    [items, siteUrl, whatsappNumber, customerNote, isDemoPreview],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(waPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // User can select the textarea directly
    }
  }

  if (!hydrated) {
    return (
      <div className="rounded-sm border border-[#d9d8ce] bg-white p-10 text-center text-sm text-[#565d54]">
        Cargando tu lista de pedido...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {storageWarning && (
        <div
          role="status"
          className="rounded-sm border border-[#e8cf7a] bg-[#fcf6d8] p-4 text-sm text-[#574000]"
        >
          {storageWarning}
        </div>
      )}

      {reconciliationNotices.length > 0 && (
        <div
          role="status"
          className="rounded-sm border border-[#e8cf7a] bg-[#fcf6d8] p-4 text-sm text-[#4d3800]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">
                  Actualizamos tu lista con el catálogo publicado:
                </p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                  {reconciliationNotices.map((n) => (
                    <li key={`${n.lineKey}-${n.kind}`}>{n.message}</li>
                  ))}
                </ul>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissNotices}
              className="text-xs font-bold underline"
            >
              Ocultar aviso
            </button>
          </div>
        </div>
      )}

      {lastClearedSnapshot && items.length === 0 && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#b9b9ad] bg-white p-4 text-sm"
        >
          <span>Vaciaste tu lista de pedido.</span>
          <button
            type="button"
            onClick={restoreClearedCart}
            className="btn-outline text-xs"
          >
            Restaurar lista anterior
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-sm border border-[#d9d8ce] bg-white px-6 py-14 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f2ec] text-[#125c36]">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl font-extrabold uppercase text-[#111511]">
            Aún no tienes prendas en tu lista
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#565d54]">
            Recorre el catálogo, elige tus tallas y colores y vuelve aquí para revisar el resumen y enviarlo por WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="/tienda" className="btn-primary">
              Explorar la tienda
            </a>
            <a href="/taller#cotizar" className="btn-outline">
              Cotizar en el taller
            </a>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Lines */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold uppercase text-[#111511]">
                Referencias seleccionadas ({summary.totalUnits}{' '}
                {summary.totalUnits === 1 ? 'unidad' : 'unidades'})
              </h2>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="text-xs font-bold text-[#565d54] underline hover:text-[#8c1d18]"
                >
                  Vaciar lista completa
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setConfirmClear(false);
                    }}
                    className="rounded-xs bg-[#8c1d18] px-2.5 py-1 font-bold text-white"
                  >
                    Sí, vaciar todo
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="font-semibold text-[#565d54]"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>

            <ul className="divide-y divide-[#d9d8ce] rounded-sm border border-[#d9d8ce] bg-white">
              {items.map((item) => {
                const isSoldOut = item.availability === 'soldOut';
                return (
                  <li
                    key={item.lineKey}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                  >
                    <a
                      href={`/productos/${item.productSlug}`}
                      className="h-28 w-24 shrink-0 overflow-hidden rounded-sm border border-[#d9d8ce] bg-[#efeee6]"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        width={96}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    </a>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={`/productos/${item.productSlug}`}
                          className="text-base font-bold text-[#111511] hover:text-[#125c36]"
                        >
                          {item.productName}
                        </a>
                        <button
                          type="button"
                          onClick={() => removeItem(item.lineKey)}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#565d54] hover:bg-[#efeee6] hover:text-[#8c1d18]"
                          aria-label={`Eliminar ${item.productName}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-xs text-[#565d54]">
                        Color: <strong>{item.color}</strong> · Talla:{' '}
                        <strong>{item.size}</strong> · Ref. {item.sku}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-xs px-2 py-0.5 text-[11px] font-bold uppercase ${
                            item.availability === 'available'
                              ? 'bg-[#e4f3ea] text-[#0d4b2a]'
                              : item.availability === 'madeToOrder'
                                ? 'bg-[#fdf2cc] text-[#6a4c00]'
                                : 'bg-[#ecece6] text-[#4c514a]'
                          }`}
                        >
                          {availabilityLabel(item.availability)}
                        </span>
                        <span className="text-xs text-[#565d54]">
                          Unitario: {formatCop(item.unitPriceCop)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {!isSoldOut ? (
                          <div className="inline-flex items-center rounded-sm border border-[#b9b9ad] bg-[#f7f6f0]">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.lineKey, item.quantity - 1)
                              }
                              className="inline-flex h-10 w-10 items-center justify-center hover:bg-white"
                              aria-label={`Disminuir cantidad de ${item.productName}`}
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="min-w-[2.5rem] text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.lineKey, item.quantity + 1)
                              }
                              className="inline-flex h-10 w-10 items-center justify-center hover:bg-white"
                              aria-label={`Aumentar cantidad de ${item.productName}`}
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#8c1d18]">
                            Agotado — excluido del subtotal
                          </span>
                        )}

                        <span className="text-base font-extrabold text-[#111511]">
                          {formatCop(item.unitPriceCop * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right: Summary & WhatsApp Preparation */}
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-4 rounded-sm border border-[#d9d8ce] bg-white p-5 sm:p-6">
              <h2 className="font-display text-2xl font-bold uppercase text-[#111511]">
                Resumen de solicitud
              </h2>

              <dl className="space-y-2 border-b border-[#efeee6] pb-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#565d54]">Subtotal estimado de productos</dt>
                  <dd className="font-extrabold text-[#111511]">
                    {formatCop(summary.subtotalCop)}
                  </dd>
                </div>
                <div className="flex justify-between text-xs text-[#565d54]">
                  <dt>Envío o entrega</dt>
                  <dd className="font-semibold">A confirmar por WhatsApp</dd>
                </div>
                <div className="flex justify-between text-xs text-[#565d54]">
                  <dt>Personalizaciones adicionales</dt>
                  <dd className="font-semibold">No incluidas (si aplica)</dd>
                </div>
              </dl>

              <div>
                <label
                  htmlFor="cart-customer-note"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Nota opcional para el mensaje
                </label>
                <textarea
                  id="cart-customer-note"
                  rows={2}
                  maxLength={280}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Ej.: Barrio en Cartagena para entrega o duda sobre una talla..."
                  className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-2.5 text-sm text-[#111511]"
                />
              </div>

              <div className="space-y-2.5">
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
                ) : null}

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={summary.orderableItems.length === 0}
                  className={
                    waPayload.isConfigured
                      ? 'btn-outline w-full text-sm disabled:opacity-50'
                      : 'btn-primary w-full disabled:opacity-50'
                  }
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Mensaje copiado al portapapeles
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copiar mensaje de solicitud
                    </>
                  )}
                </button>
              </div>

              {waPayload.exceedsRecommendedUrlLength && (
                <p className="rounded-xs bg-[#fcf6d8] p-2.5 text-xs text-[#574000]">
                  Tu lista es extensa; si WhatsApp recorta el texto al abrir, usa el botón “Copiar mensaje de solicitud” y pégalo directamente en el chat.
                </p>
              )}

              <p className="text-xs leading-relaxed text-[#565d54]">
                Abrir WhatsApp no confirma la venta ni borra tu lista automáticamente, para que puedas revisarla mientras coordinas con nuestro equipo.
              </p>
            </div>

            {/* Transparent Message Preview */}
            <div className="rounded-sm border border-[#d9d8ce] bg-white p-5">
              <label
                htmlFor="whatsapp-message-preview"
                className="block text-xs font-bold uppercase tracking-wider text-[#125c36]"
              >
                Vista previa del mensaje para WhatsApp
              </label>
              <textarea
                id="whatsapp-message-preview"
                readOnly
                rows={10}
                value={waPayload.message}
                className="mt-2 w-full rounded-sm border border-[#d9d8ce] bg-[#f7f6f0] p-3 font-mono text-xs leading-relaxed text-[#111511]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
