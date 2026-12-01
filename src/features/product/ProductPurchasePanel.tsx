import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import type { Product } from '@/domain/types';
import { emitCartDrawerState, useCartStore } from '@/features/cart/useCartStore';
import { availabilityLabel, formatCop } from '@/lib/format';
import { formatProductPrice } from '@/lib/pricing';
import {
  getInitialVariantSelection,
  resolveVariantSelection,
  selectColorSafely,
  selectSizeSafely,
  type VariantSelectionState,
} from '@/lib/variants';
import { buildSingleProductWhatsAppPayload } from '@/lib/whatsapp';

interface ProductPurchasePanelProps {
  product: Product;
  siteUrl: string;
  whatsappNumber?: string;
  isDemoPreview: boolean;
}

export default function ProductPurchasePanel({
  product,
  siteUrl,
  whatsappNumber,
  isDemoPreview,
}: ProductPurchasePanelProps) {
  const [selection, setSelection] = useState<VariantSelectionState>(() =>
    getInitialVariantSelection(product.variants),
  );
  const [quantity, setQuantity] = useState(1);
  const [promptError, setPromptError] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [copiedFallback, setCopiedFallback] = useState(false);

  const { addItem } = useCartStore();

  const resolution = useMemo(
    () => resolveVariantSelection(product, selection),
    [product, selection],
  );

  const priceDisplay = useMemo(
    () => formatProductPrice(product, resolution.matchedVariant ?? undefined),
    [product, resolution.matchedVariant],
  );

  const effectiveAvailability =
    resolution.matchedVariant?.availability ?? product.availability;
  const effectiveLeadTime =
    resolution.matchedVariant?.leadTimeNote ?? product.leadTimeNote;

  const waPayload = useMemo(() => {
    const color =
      resolution.matchedVariant?.color ??
      selection.selectedColor ??
      product.variants[0]?.color ??
      'Por definir';
    const size =
      resolution.matchedVariant?.size ??
      selection.selectedSize ??
      product.variants[0]?.size ??
      'Por definir';

    return buildSingleProductWhatsAppPayload({
      productName: product.name,
      productSlug: product.slug,
      size,
      color,
      quantity,
      unitPriceCop: resolution.effectivePriceCop,
      availability: effectiveAvailability,
      siteUrl,
      whatsappNumber,
      isDemoPreview,
    });
  }, [
    product,
    resolution,
    selection,
    quantity,
    effectiveAvailability,
    siteUrl,
    whatsappNumber,
    isDemoPreview,
  ]);

  function handleColorClick(color: string) {
    setPromptError(null);
    setAddedFeedback(false);
    setSelection((prev) => selectColorSafely(product.variants, prev, color));
  }

  function handleSizeClick(size: string) {
    setPromptError(null);
    setAddedFeedback(false);
    setSelection((prev) => selectSizeSafely(product.variants, prev, size));
  }

  function handleAddToCart() {
    if (!resolution.canAddToCart || !resolution.matchedVariant || resolution.effectivePriceCop === null) {
      setPromptError(
        resolution.validationMessage ??
          'Completa tu selección antes de agregar al pedido.',
      );
      return;
    }

    const primaryImage = resolution.matchedVariant.image ?? product.images[0];
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      variantId: resolution.matchedVariant.id,
      sku: resolution.matchedVariant.sku,
      size: resolution.matchedVariant.size,
      color: resolution.matchedVariant.color,
      unitPriceCop: resolution.effectivePriceCop,
      quantity,
      availability: resolution.matchedVariant.availability,
      imageUrl: primaryImage?.url ?? '/images/catalog/placeholder-jersey.svg',
      imageAlt: primaryImage?.alt ?? product.name,
    });

    setPromptError(null);
    setAddedFeedback(true);
    emitCartDrawerState(true);
  }

  async function handleCopyDirectMessage() {
    if (
      product.priceMode !== 'quote' &&
      effectiveAvailability !== 'soldOut' &&
      !resolution.matchedVariant
    ) {
      setPromptError(
        resolution.validationMessage ?? 'Selecciona talla y color antes de continuar.',
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(waPayload.message);
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2600);
    } catch {
      setPromptError('No se pudo copiar automáticamente. Usa la lista de pedido para revisar el texto.');
    }
  }

  function handleDirectWhatsAppClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (
      product.priceMode !== 'quote' &&
      product.availability !== 'soldOut' &&
      !resolution.matchedVariant
    ) {
      e.preventDefault();
      setPromptError(
        resolution.validationMessage ??
          'Selecciona color y talla antes de preparar el mensaje de WhatsApp.',
      );
    }
  }

  const isQuoteOnly = product.priceMode === 'quote';
  const isAllSoldOut = product.availability === 'soldOut';
  const isSelectedSoldOut = resolution.matchedVariant?.availability === 'soldOut';

  return (
    <div className="space-y-6 rounded-sm border border-[#d9d8ce] bg-white p-5 sm:p-6">
      {/* Price & Status */}
      <div className="space-y-2 border-b border-[#efeee6] pb-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-xs border px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
              effectiveAvailability === 'available'
                ? 'border-[#b7dec5] bg-[#e4f3ea] text-[#0d4b2a]'
                : effectiveAvailability === 'madeToOrder'
                  ? 'border-[#e8cf7a] bg-[#fdf2cc] text-[#6a4c00]'
                  : 'border-[#cdcdc4] bg-[#ecece6] text-[#4c514a]'
            }`}
          >
            {availabilityLabel(effectiveAvailability)}
          </span>
          {resolution.matchedVariant && (
            <span className="text-xs font-medium text-[#565d54]">
              Ref. {resolution.matchedVariant.sku}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-baseline gap-3">
          <p
            className={`font-display text-4xl font-extrabold tracking-tight ${
              isQuoteOnly ? 'text-[#125c36]' : 'text-[#111511]'
            }`}
          >
            {priceDisplay.label}
          </p>
          {isDemoPreview && !isQuoteOnly && (
            <span className="text-xs font-medium text-[#565d54]">
              Precio ilustrativo de vista previa
            </span>
          )}
        </div>

        {effectiveAvailability === 'madeToOrder' && (
          <p className="rounded-xs border border-[#e8cf7a] bg-[#fcf6d8] px-3 py-2 text-xs leading-relaxed text-[#574000]">
            <strong>Bajo pedido:</strong>{' '}
            {effectiveLeadTime ??
              'Esta referencia se confecciona o personaliza al confirmar tu solicitud por WhatsApp.'}
          </p>
        )}
      </div>

      {/* Color Selector */}
      {resolution.colorOptions.length > 0 && !resolution.isSingleOption && (
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-bold uppercase tracking-wider text-[#111511]">
            Color:{' '}
            <span className="font-semibold normal-case text-[#125c36]">
              {selection.selectedColor ?? 'Selecciona un color'}
            </span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {resolution.colorOptions.map((opt) => {
              const selected = selection.selectedColor === opt.color;
              return (
                <button
                  key={opt.color}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleColorClick(opt.color)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-3.5 text-sm font-semibold transition-colors ${
                    selected
                      ? 'border-[#111511] bg-[#111511] text-[#f2cd24]'
                      : 'border-[#b9b9ad] bg-[#f7f6f0] text-[#111511] hover:border-[#125c36]'
                  }`}
                >
                  {opt.colorHex && (
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full border border-black/25"
                      style={{ backgroundColor: opt.colorHex }}
                    />
                  )}
                  <span>{opt.color}</span>
                  {!opt.hasOrderableStock && (
                    <span className="text-[11px] opacity-80">(Agotado)</span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Size / Dimension Selector */}
      {resolution.sizeOptions.length > 0 && !resolution.isSingleOption && (
        <fieldset className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <legend className="text-xs font-bold uppercase tracking-wider text-[#111511]">
              Talla o medida:{' '}
              <span className="font-semibold normal-case text-[#125c36]">
                {selection.selectedSize ?? 'Selecciona una talla'}
              </span>
            </legend>
            {product.sizeGuideSlug && (
              <a
                href={`/guia-de-tallas#${product.sizeGuideSlug}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#125c36] underline underline-offset-4 hover:text-[#0c4226]"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                Guía de tallas
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {resolution.sizeOptions.map((opt) => {
              const selected = selection.selectedSize === opt.size;
              const isUnavailableCombo = !opt.compatibleWithSelection;
              const isSoldOutCombo = opt.statusForSelection === 'soldOut';

              return (
                <button
                  key={opt.size}
                  type="button"
                  disabled={isUnavailableCombo}
                  aria-disabled={isUnavailableCombo}
                  aria-pressed={selected}
                  onClick={() => handleSizeClick(opt.size)}
                  className={`inline-flex min-h-[44px] min-w-[56px] flex-col items-center justify-center rounded-sm border px-3 py-1.5 text-sm font-bold transition-colors ${
                    isUnavailableCombo
                      ? 'cursor-not-allowed border-dashed border-[#cdcdc4] bg-[#f4f4ee] text-[#848a82] line-through'
                      : selected
                        ? 'border-[#111511] bg-[#111511] text-[#f2cd24]'
                        : isSoldOutCombo
                          ? 'border-[#cdcdc4] bg-[#ecece6] text-[#565d54] hover:border-[#111511]'
                          : 'border-[#b9b9ad] bg-white text-[#111511] hover:border-[#125c36]'
                  }`}
                >
                  <span>{opt.size}</span>
                  {isUnavailableCombo && (
                    <span className="text-[10px] font-medium no-underline">
                      No existe
                    </span>
                  )}
                  {!isUnavailableCombo && isSoldOutCombo && (
                    <span className="text-[10px] font-medium">Agotado</span>
                  )}
                  {!isUnavailableCombo && opt.statusForSelection === 'madeToOrder' && (
                    <span className="text-[10px] font-medium">Pedido</span>
                  )}
                </button>
              );
            })}
          </div>
          {selection.selectedColor && (
            <p className="text-xs text-[#565d54]">
              Las tallas tachadas no están disponibles en el color {selection.selectedColor}.
            </p>
          )}
        </fieldset>
      )}

      {resolution.isSingleOption && resolution.matchedVariant && (
        <div className="rounded-xs bg-[#f7f6f0] px-3.5 py-2.5 text-xs text-[#565d54]">
          <strong className="text-[#111511]">Presentación única:</strong>{' '}
          {resolution.matchedVariant.color} · {resolution.matchedVariant.size}
        </div>
      )}

      {/* Quantity Selector (for orderable or quote-approximate items) */}
      {!isAllSoldOut && !isSelectedSoldOut && (
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="product-qty-input"
            className="text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Cantidad
          </label>
          <div className="inline-flex items-center rounded-sm border border-[#b9b9ad] bg-[#f7f6f0]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="inline-flex h-11 w-11 items-center justify-center hover:bg-white"
              aria-label="Disminuir cantidad"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              id="product-qty-input"
              type="number"
              min={1}
              max={99}
              value={quantity}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                setQuantity(
                  Number.isFinite(parsed)
                    ? Math.max(1, Math.min(99, parsed))
                    : 1,
                );
              }}
              className="h-11 w-14 border-x border-[#b9b9ad] bg-white text-center text-sm font-extrabold text-[#111511]"
            />
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              className="inline-flex h-11 w-11 items-center justify-center hover:bg-white"
              aria-label="Aumentar cantidad"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Inline Validation Message */}
      {promptError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-sm border border-[#e3a39f] bg-[#fdeceb] p-3 text-xs font-semibold text-[#8c1d18]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{promptError}</span>
        </div>
      )}

      {addedFeedback && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-sm border border-[#b7dec5] bg-[#e4f3ea] p-3 text-xs font-bold text-[#0d4b2a]"
        >
          <span className="flex items-center gap-1.5">
            <Check className="h-4 w-4" aria-hidden="true" />
            Agregado a tu lista de pedido.
          </span>
          <a href="/carrito" className="underline">
            Ver lista
          </a>
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="space-y-2.5 pt-1">
        {isQuoteOnly ? (
          <>
            <a
              href={`/taller?producto=${encodeURIComponent(product.name)}#cotizar`}
              className="btn-primary w-full"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Cotizar este artículo en el taller
            </a>
            {waPayload.isConfigured && waPayload.url ? (
              <a
                href={waPayload.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Consultar cotización por WhatsApp
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyDirectMessage}
                className="btn-outline w-full"
              >
                {copiedFallback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Mensaje de cotización copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copiar mensaje de cotización
                  </>
                )}
              </button>
            )}
          </>
        ) : isAllSoldOut || isSelectedSoldOut ? (
          <>
            <p className="rounded-sm bg-[#ecece6] p-3 text-xs font-semibold text-[#4c514a]">
              Esta opción figura agotada en este momento y no puede agregarse como existencia disponible. Puedes consultarnos por próxima reposición.
            </p>
            {waPayload.isConfigured && waPayload.url ? (
              <a
                href={waPayload.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Consultar reposición por WhatsApp
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyDirectMessage}
                className="btn-outline w-full"
              >
                {copiedFallback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Consulta copiada al portapapeles
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copiar consulta de reposición
                  </>
                )}
              </button>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleAddToCart}
              className="btn-primary w-full"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Agregar al pedido
              {resolution.effectivePriceCop !== null && (
                <span className="font-extrabold">
                  · {formatCop(resolution.effectivePriceCop * quantity, false)}
                </span>
              )}
            </button>

            {waPayload.isConfigured && waPayload.url ? (
              <a
                href={waPayload.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDirectWhatsAppClick}
                className="btn-green w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Pedir por WhatsApp
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyDirectMessage}
                className="btn-green w-full"
              >
                {copiedFallback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Mensaje de pedido copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copiar mensaje para WhatsApp
                  </>
                )}
              </button>
            )}
          </>
        )}

        {product.isCustomizable && !isQuoteOnly && (
          <a
            href={`/taller?producto=${encodeURIComponent(product.name)}#cotizar`}
            className="btn-outline w-full text-sm"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Cotizar personalización
          </a>
        )}
      </div>

      {/* Honest Delivery & Confirmation Note */}
      <div className="border-t border-[#efeee6] pt-4 text-xs leading-relaxed text-[#565d54]">
        <p>
          <strong>Cómo se coordina:</strong> este sitio no procesa pagos ni descuenta stock automáticamente. Al enviar tu solicitud por WhatsApp confirmamos disponibilidad vigente, entrega en Cartagena o envío nacional y forma de pago.
        </p>
      </div>
    </div>
  );
}
