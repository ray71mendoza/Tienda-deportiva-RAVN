import { describe, expect, it } from 'vitest';
import { DEMO_PRODUCTS } from '@/data/fixtures/products';
import { formatProductPrice, getProductDisplayPriceCop } from '@/lib/pricing';
import {
  getInitialVariantSelection,
  resolveVariantSelection,
  selectColorSafely,
} from '@/lib/variants';

describe('Variant matrix & pricing rules', () => {
  const asymmetricShirt = DEMO_PRODUCTS.find(
    (p) => p.slug === 'camiseta-futbolera-tribuna-caribe',
  )!;
  const flagWithFromPrice = DEMO_PRODUCTS.find(
    (p) => p.slug === 'bandera-de-asta-auriverde',
  )!;
  const quoteBanner = DEMO_PRODUCTS.find(
    (p) => p.slug === 'trapo-de-frente-personalizado',
  )!;
  const singleOptionKeyring = DEMO_PRODUCTS.find(
    (p) => p.slug === 'llavero-textil-auriverde',
  )!;

  it('does not silently pre-select required size or color when multiple options exist', () => {
    const initial = getInitialVariantSelection(asymmetricShirt.variants);
    expect(initial.selectedColor).toBeNull();
    expect(initial.selectedSize).toBeNull();

    const resolved = resolveVariantSelection(asymmetricShirt, initial);
    expect(resolved.canAddToCart).toBe(false);
    expect(resolved.validationMessage).toMatch(/Selecciona un color y una talla/i);
  });

  it('auto-resolves a single-option accessory cleanly', () => {
    const initial = getInitialVariantSelection(singleOptionKeyring.variants);
    const resolved = resolveVariantSelection(singleOptionKeyring, initial);
    expect(resolved.isSingleOption).toBe(true);
    expect(resolved.canAddToCart).toBe(true);
    expect(resolved.effectivePriceCop).toBe(14000);
  });

  it('prevents invalid color/size combinations and clears incompatible size when switching color', () => {
    // Verde Estadio has M, L, XL (no S); Negro Carbón has S, M (no L, XL)
    const afterNegroS = resolveVariantSelection(asymmetricShirt, {
      selectedColor: 'Negro Carbón',
      selectedSize: 'S',
    });
    expect(afterNegroS.canAddToCart).toBe(true);
    expect(afterNegroS.matchedVariant?.sku).toBe('TA-TC-NG-S');

    // Size L must be marked incompatible for Negro Carbón
    const sizeL = afterNegroS.sizeOptions.find((o) => o.size === 'L');
    expect(sizeL?.compatibleWithSelection).toBe(false);
    expect(sizeL?.statusForSelection).toBe('unavailableCombination');

    // Switching to Verde Estadio while S is selected must clear S cleanly
    const switched = selectColorSafely(
      asymmetricShirt.variants,
      { selectedColor: 'Negro Carbón', selectedSize: 'S' },
      'Verde Estadio',
    );
    expect(switched).toEqual({ selectedColor: 'Verde Estadio', selectedSize: null });
  });

  it('blocks sold-out variant from being added as available stock', () => {
    const resolved = resolveVariantSelection(asymmetricShirt, {
      selectedColor: 'Verde Estadio',
      selectedSize: 'XL',
    });
    expect(resolved.matchedVariant?.availability).toBe('soldOut');
    expect(resolved.canAddToCart).toBe(false);
    expect(resolved.validationMessage).toMatch(/agotada/i);
  });

  it('computes "Desde" price from real offered variants and updates per selected variant', () => {
    expect(getProductDisplayPriceCop(flagWithFromPrice)).toBe(45000);
    expect(formatProductPrice(flagWithFromPrice).label).toBe('Desde $45.000 COP');

    const largestFlag = flagWithFromPrice.variants.find(
      (v) => v.size === '2 × 1,5 m',
    )!;
    expect(formatProductPrice(flagWithFromPrice, largestFlag).label).toBe(
      '$92.000 COP',
    );
  });

  it('never displays $0 for quote-only products and blocks cart addition', () => {
    const price = formatProductPrice(quoteBanner);
    expect(price.isQuoteOnly).toBe(true);
    expect(price.label).toBe('Cotizar');
    expect(price.label).not.toContain('$0');

    const resolved = resolveVariantSelection(
      quoteBanner,
      getInitialVariantSelection(quoteBanner.variants),
    );
    expect(resolved.canAddToCart).toBe(false);
  });
});
