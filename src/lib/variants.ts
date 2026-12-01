import type { AvailabilityStatus, Product, ProductVariant } from '@/domain/types';
import { getVariantPriceCop } from './pricing';

export interface ColorOption {
  color: string;
  colorHex?: string;
  /** True if at least one variant in this color exists */
  exists: boolean;
  /** True if compatible with the currently selected size (or any variant if no size selected) */
  compatibleWithSelection: boolean;
  /** True if at least one compatible variant is available or madeToOrder */
  hasOrderableStock: boolean;
}

export interface SizeOption {
  size: string;
  /** True if compatible with the currently selected color (or any variant if no color selected) */
  compatibleWithSelection: boolean;
  /** Availability of the exact combination when color is selected, or best availability across colors */
  statusForSelection: AvailabilityStatus | 'unavailableCombination';
}

export interface VariantSelectionState {
  selectedColor: string | null;
  selectedSize: string | null;
}

export interface VariantResolution {
  /** Whether the product only has one fixed option (e.g. single-option sticker pack or keyring) */
  isSingleOption: boolean;
  requiresColorChoice: boolean;
  requiresSizeChoice: boolean;
  colorOptions: ColorOption[];
  sizeOptions: SizeOption[];
  matchedVariant: ProductVariant | null;
  effectivePriceCop: number | null;
  canAddToCart: boolean;
  /** Clear Spanish message guiding the buyer if selection is incomplete or unavailable */
  validationMessage: string | null;
}

/**
 * Returns initial variant selection without silently picking a required size or color.
 * Only auto-resolves when the product has a single fixed variant (1 color and 1 size).
 */
export function getInitialVariantSelection(
  variants: ProductVariant[],
): VariantSelectionState {
  if (variants.length === 1 && variants[0]) {
    return {
      selectedColor: variants[0].color,
      selectedSize: variants[0].size,
    };
  }

  const uniqueColors = Array.from(new Set(variants.map((v) => v.color)));
  const uniqueSizes = Array.from(new Set(variants.map((v) => v.size)));

  return {
    selectedColor: uniqueColors.length === 1 ? (uniqueColors[0] ?? null) : null,
    selectedSize: uniqueSizes.length === 1 ? (uniqueSizes[0] ?? null) : null,
  };
}

export function resolveVariantSelection(
  product: Pick<Product, 'priceMode' | 'basePriceCop' | 'variants'>,
  selection: VariantSelectionState,
): VariantResolution {
  const { variants } = product;
  const uniqueColors = Array.from(new Set(variants.map((v) => v.color)));
  const uniqueSizes = Array.from(new Set(variants.map((v) => v.size)));

  const isSingleOption = variants.length === 1;
  const requiresColorChoice = uniqueColors.length > 1;
  const requiresSizeChoice = uniqueSizes.length > 1;

  const colorOptions: ColorOption[] = uniqueColors.map((color) => {
    const variantsOfColor = variants.filter((v) => v.color === color);
    const hex = variantsOfColor.find((v) => v.colorHex)?.colorHex;
    const matchingSelection = selection.selectedSize
      ? variantsOfColor.filter((v) => v.size === selection.selectedSize)
      : variantsOfColor;
    return {
      color,
      colorHex: hex,
      exists: variantsOfColor.length > 0,
      compatibleWithSelection: matchingSelection.length > 0,
      hasOrderableStock: matchingSelection.some(
        (v) => v.availability !== 'soldOut',
      ),
    };
  });

  const sizeOptions: SizeOption[] = uniqueSizes.map((size) => {
    const variantsOfSize = variants.filter((v) => v.size === size);
    const matchingSelection = selection.selectedColor
      ? variantsOfSize.filter((v) => v.color === selection.selectedColor)
      : variantsOfSize;

    if (matchingSelection.length === 0) {
      return {
        size,
        compatibleWithSelection: false,
        statusForSelection: 'unavailableCombination',
      };
    }

    let statusForSelection: AvailabilityStatus = 'soldOut';
    if (matchingSelection.some((v) => v.availability === 'available')) {
      statusForSelection = 'available';
    } else if (
      matchingSelection.some((v) => v.availability === 'madeToOrder')
    ) {
      statusForSelection = 'madeToOrder';
    }

    return {
      size,
      compatibleWithSelection: true,
      statusForSelection,
    };
  });

  const effectiveColor =
    selection.selectedColor ??
    (uniqueColors.length === 1 ? (uniqueColors[0] ?? null) : null);
  const effectiveSize =
    selection.selectedSize ??
    (uniqueSizes.length === 1 ? (uniqueSizes[0] ?? null) : null);

  let matchedVariant: ProductVariant | null = null;
  if (effectiveColor && effectiveSize) {
    matchedVariant =
      variants.find(
        (v) => v.color === effectiveColor && v.size === effectiveSize,
      ) ?? null;
  }

  let validationMessage: string | null = null;
  if (product.priceMode === 'quote') {
    validationMessage =
      'Este artículo se gestiona únicamente bajo cotización personalizada.';
  } else if (!effectiveColor && !effectiveSize) {
    validationMessage = 'Selecciona un color y una talla antes de agregar al pedido.';
  } else if (!effectiveColor) {
    validationMessage = 'Selecciona un color para continuar.';
  } else if (!effectiveSize) {
    validationMessage = 'Selecciona una talla para continuar.';
  } else if (!matchedVariant) {
    validationMessage = `La combinación ${effectiveColor} en talla ${effectiveSize} no existe para esta referencia.`;
  } else if (matchedVariant.availability === 'soldOut') {
    validationMessage = `La combinación ${matchedVariant.color} · talla ${matchedVariant.size} está agotada en este momento.`;
  }

  const effectivePriceCop = matchedVariant
    ? getVariantPriceCop(product, matchedVariant)
    : null;

  const canAddToCart =
    product.priceMode !== 'quote' &&
    matchedVariant !== null &&
    matchedVariant.availability !== 'soldOut' &&
    effectivePriceCop !== null;

  return {
    isSingleOption,
    requiresColorChoice,
    requiresSizeChoice,
    colorOptions,
    sizeOptions,
    matchedVariant,
    effectivePriceCop,
    canAddToCart,
    validationMessage,
  };
}

/**
 * Ensures selecting a new color does not leave an incompatible size selected.
 */
export function selectColorSafely(
  variants: ProductVariant[],
  current: VariantSelectionState,
  nextColor: string,
): VariantSelectionState {
  if (!current.selectedSize) {
    return { selectedColor: nextColor, selectedSize: null };
  }
  const comboExists = variants.some(
    (v) => v.color === nextColor && v.size === current.selectedSize,
  );
  return {
    selectedColor: nextColor,
    selectedSize: comboExists ? current.selectedSize : null,
  };
}

/**
 * Ensures selecting a new size does not leave an incompatible color selected.
 */
export function selectSizeSafely(
  variants: ProductVariant[],
  current: VariantSelectionState,
  nextSize: string,
): VariantSelectionState {
  if (!current.selectedColor) {
    return { selectedColor: null, selectedSize: nextSize };
  }
  const comboExists = variants.some(
    (v) => v.color === current.selectedColor && v.size === nextSize,
  );
  return {
    selectedColor: comboExists ? current.selectedColor : null,
    selectedSize: nextSize,
  };
}
