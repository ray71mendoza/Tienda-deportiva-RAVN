import type {
  AudienceType,
  AvailabilityStatus,
  CatalogIndexItem,
  Category,
  Collection,
  Product,
} from '@/domain/types';
import { normalizeSearchText } from './format';
import { getProductDisplayPriceCop } from './pricing';

export type CatalogSortOption =
  | 'featured'
  | 'newest'
  | 'name-asc'
  | 'price-asc'
  | 'price-desc';

export type PriceBandFilter = '' | 'under-50k' | '50k-100k' | 'over-100k' | 'quote';

export interface CatalogFilterState {
  q: string;
  category: string;
  collection: string;
  size: string;
  color: string;
  availability: '' | AvailabilityStatus;
  audience: '' | AudienceType;
  priceBand: PriceBandFilter;
  customizableOnly: boolean;
  sort: CatalogSortOption;
  page: number;
}

export const DEFAULT_CATALOG_FILTERS: CatalogFilterState = {
  q: '',
  category: '',
  collection: '',
  size: '',
  color: '',
  availability: '',
  audience: '',
  priceBand: '',
  customizableOnly: false,
  sort: 'featured',
  page: 1,
};

export interface CatalogQueryResult {
  items: CatalogIndexItem[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Adapter boundary so the local search engine can be replaced with a hosted search
 * provider later without changing UI components.
 */
export interface CatalogSearchAdapter {
  query(
    items: CatalogIndexItem[],
    filters: CatalogFilterState,
    pageSize: number,
  ): CatalogQueryResult;
}

export function buildCatalogIndex(
  products: Product[],
  categories: Category[],
  collections: Collection[],
): CatalogIndexItem[] {
  const categoryNameBySlug = new Map(categories.map((c) => [c.slug, c.name]));
  const collectionNameBySlug = new Map(collections.map((c) => [c.slug, c.name]));

  return products.map((product) => {
    const sizes = Array.from(new Set(product.variants.map((v) => v.size)));
    const colors = Array.from(new Set(product.variants.map((v) => v.color)));
    const categoryName = categoryNameBySlug.get(product.categorySlug) ?? '';
    const collectionNames = product.collectionSlugs
      .map((s) => collectionNameBySlug.get(s) ?? '')
      .join(' ');

    const searchTokens = normalizeSearchText(
      [
        product.name,
        product.shortDescription,
        categoryName,
        collectionNames,
        ...product.searchSynonyms,
        ...colors,
        ...sizes,
      ].join(' '),
    );

    const primaryImage = product.images[0] ?? {
      url: '/images/catalog/placeholder-jersey.svg',
      alt: product.name,
      width: 800,
      height: 1000,
      kind: 'illustrative' as const,
      isIllustrative: true,
    };

    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      shortDescription: product.shortDescription,
      categorySlug: product.categorySlug,
      collectionSlugs: product.collectionSlugs,
      audience: product.audience,
      priceMode: product.priceMode,
      displayPriceCop: getProductDisplayPriceCop(product),
      availability: product.availability,
      isCustomizable: product.isCustomizable,
      sizes,
      colors,
      searchTokens,
      badge: product.badge,
      featured: product.featured,
      featuredOrder: product.featuredOrder ?? 999,
      publishedAt: product.publishedAt,
      thumbnail: primaryImage,
      provenance: product.provenance,
    };
  });
}

function matchesPriceBand(item: CatalogIndexItem, band: PriceBandFilter): boolean {
  if (!band) return true;
  if (band === 'quote') return item.priceMode === 'quote';
  if (item.displayPriceCop === null) return false;
  switch (band) {
    case 'under-50k':
      return item.displayPriceCop < 50000;
    case '50k-100k':
      return item.displayPriceCop >= 50000 && item.displayPriceCop <= 100000;
    case 'over-100k':
      return item.displayPriceCop > 100000;
    default:
      return true;
  }
}

export function sortCatalogItems(
  items: CatalogIndexItem[],
  sort: CatalogSortOption,
): CatalogIndexItem[] {
  const copy = [...items];

  copy.sort((a, b) => {
    switch (sort) {
      case 'newest':
        return b.publishedAt.localeCompare(a.publishedAt);
      case 'name-asc':
        return a.name.localeCompare(b.name, 'es-CO');
      case 'price-asc': {
        // Quote-only items consistently appear at the end of price sorts
        if (a.displayPriceCop === null && b.displayPriceCop === null) {
          return a.name.localeCompare(b.name, 'es-CO');
        }
        if (a.displayPriceCop === null) return 1;
        if (b.displayPriceCop === null) return -1;
        if (a.displayPriceCop !== b.displayPriceCop) {
          return a.displayPriceCop - b.displayPriceCop;
        }
        return a.name.localeCompare(b.name, 'es-CO');
      }
      case 'price-desc': {
        if (a.displayPriceCop === null && b.displayPriceCop === null) {
          return a.name.localeCompare(b.name, 'es-CO');
        }
        if (a.displayPriceCop === null) return 1;
        if (b.displayPriceCop === null) return -1;
        if (a.displayPriceCop !== b.displayPriceCop) {
          return b.displayPriceCop - a.displayPriceCop;
        }
        return a.name.localeCompare(b.name, 'es-CO');
      }
      case 'featured':
      default: {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.featuredOrder !== b.featuredOrder) {
          return a.featuredOrder - b.featuredOrder;
        }
        return b.publishedAt.localeCompare(a.publishedAt);
      }
    }
  });

  return copy;
}

export const localCatalogSearchAdapter: CatalogSearchAdapter = {
  query(items, filters, pageSize = 12) {
    const queryTerms = normalizeSearchText(filters.q)
      .split(' ')
      .filter((t) => t.length > 0);

    const filtered = items.filter((item) => {
      if (queryTerms.length > 0) {
        const matchesAll = queryTerms.every((term) =>
          item.searchTokens.includes(term),
        );
        if (!matchesAll) return false;
      }

      if (filters.category && item.categorySlug !== filters.category) {
        return false;
      }
      if (
        filters.collection &&
        !item.collectionSlugs.includes(filters.collection)
      ) {
        return false;
      }
      if (filters.size && !item.sizes.includes(filters.size)) {
        return false;
      }
      if (filters.color && !item.colors.includes(filters.color)) {
        return false;
      }
      if (filters.availability && item.availability !== filters.availability) {
        return false;
      }
      if (filters.audience && item.audience !== filters.audience) {
        return false;
      }
      if (!matchesPriceBand(item, filters.priceBand)) {
        return false;
      }
      if (filters.customizableOnly && !item.isCustomizable) {
        return false;
      }

      return true;
    });

    const sorted = sortCatalogItems(filtered, filters.sort);
    const totalCount = sorted.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const safePage = Math.max(1, Math.min(filters.page, totalPages));
    const start = (safePage - 1) * pageSize;

    return {
      items: sorted.slice(start, start + pageSize),
      totalCount,
      page: safePage,
      pageSize,
      totalPages,
    };
  },
};

const VALID_SORTS: CatalogSortOption[] = [
  'featured',
  'newest',
  'name-asc',
  'price-asc',
  'price-desc',
];

const VALID_AVAILABILITY: AvailabilityStatus[] = [
  'available',
  'madeToOrder',
  'soldOut',
];

const VALID_AUDIENCES: AudienceType[] = [
  'unisex',
  'adulto',
  'infantil',
  'mascotas',
  'hinchada',
];

const VALID_PRICE_BANDS: PriceBandFilter[] = [
  '',
  'under-50k',
  '50k-100k',
  'over-100k',
  'quote',
];

export function parseFiltersFromSearchParams(
  search: string | URLSearchParams,
  overrides: Partial<CatalogFilterState> = {},
): CatalogFilterState {
  const params =
    typeof search === 'string' ? new URLSearchParams(search) : search;

  const rawSort = params.get('orden') ?? '';
  const sort = VALID_SORTS.includes(rawSort as CatalogSortOption)
    ? (rawSort as CatalogSortOption)
    : 'featured';

  const rawAvail = params.get('disponibilidad') ?? '';
  const availability = VALID_AVAILABILITY.includes(
    rawAvail as AvailabilityStatus,
  )
    ? (rawAvail as AvailabilityStatus)
    : '';

  const rawAudience = params.get('publico') ?? '';
  const audience = VALID_AUDIENCES.includes(rawAudience as AudienceType)
    ? (rawAudience as AudienceType)
    : '';

  const rawPrice = params.get('precio') ?? '';
  const priceBand = VALID_PRICE_BANDS.includes(rawPrice as PriceBandFilter)
    ? (rawPrice as PriceBandFilter)
    : '';

  const parsedPage = Number.parseInt(params.get('pagina') ?? '1', 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return {
    ...DEFAULT_CATALOG_FILTERS,
    ...overrides,
    q: params.get('q') ?? overrides.q ?? '',
    category: params.get('categoria') ?? overrides.category ?? '',
    collection: params.get('coleccion') ?? overrides.collection ?? '',
    size: params.get('talla') ?? overrides.size ?? '',
    color: params.get('color') ?? overrides.color ?? '',
    availability,
    audience,
    priceBand,
    customizableOnly: params.get('personalizable') === '1',
    sort,
    page,
  };
}

export function serializeFiltersToSearchParams(
  filters: CatalogFilterState,
  lockedFields: { category?: string; collection?: string } = {},
): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set('q', filters.q.trim());
  if (filters.category && filters.category !== lockedFields.category) {
    params.set('categoria', filters.category);
  }
  if (filters.collection && filters.collection !== lockedFields.collection) {
    params.set('coleccion', filters.collection);
  }
  if (filters.size) params.set('talla', filters.size);
  if (filters.color) params.set('color', filters.color);
  if (filters.availability) params.set('disponibilidad', filters.availability);
  if (filters.audience) params.set('publico', filters.audience);
  if (filters.priceBand) params.set('precio', filters.priceBand);
  if (filters.customizableOnly) params.set('personalizable', '1');
  if (filters.sort !== 'featured') params.set('orden', filters.sort);
  if (filters.page > 1) params.set('pagina', String(filters.page));
  return params;
}
