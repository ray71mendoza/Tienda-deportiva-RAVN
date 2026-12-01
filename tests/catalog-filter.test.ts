import { describe, expect, it } from 'vitest';
import { DEMO_PRODUCTS } from '@/data/fixtures/products';
import { DEMO_CATEGORIES, DEMO_COLLECTIONS } from '@/data/fixtures/taxonomy';
import {
  buildCatalogIndex,
  DEFAULT_CATALOG_FILTERS,
  localCatalogSearchAdapter,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
} from '@/lib/catalog-filter';

describe('Catalog search, facets, sorting, and URL round-trip', () => {
  const index = buildCatalogIndex(
    DEMO_PRODUCTS,
    DEMO_CATEGORIES,
    DEMO_COLLECTIONS,
  );

  it('finds Colombian synonym "sueter" without accents and separates hoodies from casual shirts', () => {
    const res = localCatalogSearchAdapter.query(
      index,
      { ...DEFAULT_CATALOG_FILTERS, q: 'sueter' },
      30,
    );
    expect(res.totalCount).toBeGreaterThanOrEqual(4);
    expect(res.items.some((i) => i.slug === 'sueter-oversize-barrio-y-tribuna')).toBe(
      true,
    );
    // Hoodie "buzo-capota-viajero-carbon" must NOT appear as a "sueter"
    expect(res.items.some((i) => i.slug === 'buzo-capota-viajero-carbon')).toBe(
      false,
    );
  });

  it('sorts ascending/descending price while keeping quote-only products consistently at the end', () => {
    const asc = localCatalogSearchAdapter.query(
      index,
      { ...DEFAULT_CATALOG_FILTERS, sort: 'price-asc' },
      50,
    );
    expect(asc.items[0]?.displayPriceCop).toBe(12000);
    expect(asc.items[asc.items.length - 1]?.priceMode).toBe('quote');

    const desc = localCatalogSearchAdapter.query(
      index,
      { ...DEFAULT_CATALOG_FILTERS, sort: 'price-desc' },
      50,
    );
    expect(desc.items[0]?.displayPriceCop).toBe(142000);
    expect(desc.items[desc.items.length - 1]?.priceMode).toBe('quote');
  });

  it('round-trips search, filters, sorting, and pagination cleanly through URLSearchParams', () => {
    const original = {
      ...DEFAULT_CATALOG_FILTERS,
      q: 'piluso',
      collection: 'tienda-de-la-barra',
      size: 'M',
      availability: 'available' as const,
      sort: 'price-asc' as const,
      customizableOnly: true,
      page: 2,
    };

    const params = serializeFiltersToSearchParams(original);
    const parsed = parseFiltersFromSearchParams(params.toString());
    expect(parsed).toEqual(original);
  });

  it('returns zero results cleanly when no item matches', () => {
    const empty = localCatalogSearchAdapter.query(
      index,
      { ...DEFAULT_CATALOG_FILTERS, q: 'termino-inexistente-xyz' },
      12,
    );
    expect(empty.totalCount).toBe(0);
    expect(empty.items).toEqual([]);
    expect(empty.totalPages).toBe(1);
  });
});
