import type { Product, ProductVariant } from '@/domain/types';
import { formatCop } from './format';

/**
 * Resolves the integer COP price of a single variant.
 * Returns null when the product is quote-only or has no valid positive price.
 */
export function getVariantPriceCop(
  product: Pick<Product, 'priceMode' | 'basePriceCop'>,
  variant?: Pick<ProductVariant, 'priceCop'>,
): number | null {
  if (product.priceMode === 'quote') return null;
  const candidate = variant?.priceCop ?? product.basePriceCop;
  if (candidate === null || candidate === undefined) return null;
  if (!Number.isFinite(candidate) || candidate <= 0) return null;
  return Math.round(candidate);
}

/**
 * Resolves the lowest currently offered price for a product.
 * For "from" pricing, only considers variants that are currently offered
 * (available or madeToOrder), falling back to all priced variants only if every variant is sold out.
 */
export function getProductDisplayPriceCop(
  product: Pick<Product, 'priceMode' | 'basePriceCop' | 'variants'>,
): number | null {
  if (product.priceMode === 'quote') return null;

  const activeVariants = product.variants.filter(
    (v) => v.availability !== 'soldOut',
  );
  const pool = activeVariants.length > 0 ? activeVariants : product.variants;

  const prices = pool
    .map((v) => getVariantPriceCop(product, v))
    .filter((p): p is number => p !== null);

  if (prices.length > 0) {
    return Math.min(...prices);
  }

  if (
    product.basePriceCop !== null &&
    Number.isFinite(product.basePriceCop) &&
    product.basePriceCop > 0
  ) {
    return Math.round(product.basePriceCop);
  }

  return null;
}

export interface FormattedProductPrice {
  label: string;
  isQuoteOnly: boolean;
  amountCop: number | null;
}

/**
 * Produces the customer-facing price label. Never outputs "$0" for quote-only items.
 */
export function formatProductPrice(
  product: Pick<Product, 'priceMode' | 'basePriceCop' | 'variants'>,
  selectedVariant?: ProductVariant,
): FormattedProductPrice {
  if (product.priceMode === 'quote') {
    return { label: 'Cotizar', isQuoteOnly: true, amountCop: null };
  }

  if (selectedVariant) {
    const unit = getVariantPriceCop(product, selectedVariant);
    if (unit === null) {
      return { label: 'Cotizar', isQuoteOnly: true, amountCop: null };
    }
    return {
      label: formatCop(unit),
      isQuoteOnly: false,
      amountCop: unit,
    };
  }

  const displayAmount = getProductDisplayPriceCop(product);
  if (displayAmount === null) {
    return { label: 'Cotizar', isQuoteOnly: true, amountCop: null };
  }

  // Check if offered variants actually span multiple distinct prices
  const offeredVariants = product.variants.filter(
    (v) => v.availability !== 'soldOut',
  );
  const distinctPrices = new Set(
    offeredVariants
      .map((v) => getVariantPriceCop(product, v))
      .filter((p): p is number => p !== null),
  );

  const shouldPrefixFrom =
    product.priceMode === 'from' && distinctPrices.size > 1;

  return {
    label: shouldPrefixFrom
      ? `Desde ${formatCop(displayAmount)}`
      : formatCop(displayAmount),
    isQuoteOnly: false,
    amountCop: displayAmount,
  };
}

export function calculateCartSubtotalCop(
  lines: { unitPriceCop: number; quantity: number }[],
): number {
  let total = 0;
  for (const line of lines) {
    const qty = Math.max(0, Math.floor(line.quantity));
    const unit = Math.max(0, Math.round(line.unitPriceCop));
    total += unit * qty;
  }
  return total;
}
