import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  AudienceType,
  AvailabilityStatus,
  CatalogIndexItem,
} from '@/domain/types';
import {
  DEFAULT_CATALOG_FILTERS,
  localCatalogSearchAdapter,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
  type CatalogFilterState,
  type CatalogSortOption,
  type PriceBandFilter,
} from '@/lib/catalog-filter';
import { audienceLabel, availabilityLabel, formatCop } from '@/lib/format';

interface FacetOption {
  slug: string;
  name: string;
}

interface CatalogExplorerProps {
  items: CatalogIndexItem[];
  categories: FacetOption[];
  collections: FacetOption[];
  lockedCategory?: string;
  lockedCollection?: string;
  isDemoPreview: boolean;
  pageSize?: number;
}

const PRICE_BAND_LABELS: Record<Exclude<PriceBandFilter, ''>, string> = {
  'under-50k': 'Menos de $50.000',
  '50k-100k': '$50.000 – $100.000',
  'over-100k': 'Más de $100.000',
  quote: 'Bajo cotización',
};

const SORT_LABELS: Record<CatalogSortOption, string> = {
  featured: 'Destacados',
  newest: 'Más recientes',
  'name-asc': 'Nombre (A–Z)',
  'price-asc': 'Precio: menor a mayor',
  'price-desc': 'Precio: mayor a menor',
};

export default function CatalogExplorer({
  items,
  categories,
  collections,
  lockedCategory,
  lockedCollection,
  isDemoPreview,
  pageSize = 12,
}: CatalogExplorerProps) {
  const lockedOverrides = useMemo<Partial<CatalogFilterState>>(
    () => ({
      category: lockedCategory ?? '',
      collection: lockedCollection ?? '',
    }),
    [lockedCategory, lockedCollection],
  );

  const [filters, setFilters] = useState<CatalogFilterState>(() => ({
    ...DEFAULT_CATALOG_FILTERS,
    ...lockedOverrides,
  }));
  const [hydrated, setHydrated] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const filterButtonRef = useRef<HTMLButtonElement>(null);

  // Hydrate initial filters from URL and listen to browser back/forward
  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseFiltersFromSearchParams(
        window.location.search,
        lockedOverrides,
      );
      setFilters({
        ...parsed,
        category: lockedCategory ?? parsed.category,
        collection: lockedCollection ?? parsed.collection,
      });
    };

    syncFromUrl();
    setHydrated(true);
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [lockedCategory, lockedCollection, lockedOverrides]);

  // Sync filter changes to URL without losing history back/forward usability
  function applyFilters(
    updater: (prev: CatalogFilterState) => CatalogFilterState,
    resetPage = true,
  ) {
    setFilters((prev) => {
      const nextRaw = updater(prev);
      const next: CatalogFilterState = {
        ...nextRaw,
        category: lockedCategory ?? nextRaw.category,
        collection: lockedCollection ?? nextRaw.collection,
        page: resetPage ? 1 : nextRaw.page,
      };
      if (typeof window !== 'undefined') {
        const params = serializeFiltersToSearchParams(next, {
          category: lockedCategory,
          collection: lockedCollection,
        });
        const qs = params.toString();
        const nextUrl = qs
          ? `${window.location.pathname}?${qs}`
          : window.location.pathname;
        window.history.pushState(null, '', nextUrl);
      }
      return next;
    });
  }

  function resetAllFilters() {
    applyFilters(
      () => ({
        ...DEFAULT_CATALOG_FILTERS,
        ...lockedOverrides,
      }),
      true,
    );
  }

  // Mobile filter drawer keyboard Escape & focus restoration
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeBtn = drawerRef.current?.querySelector<HTMLElement>(
      '[data-close-filters="true"]',
    );
    closeBtn?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileFiltersOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      filterButtonRef.current?.focus();
    };
  }, [mobileFiltersOpen]);

  // Derive available facets from the base items scoped to locked category/collection
  const scopedBaseItems = useMemo(() => {
    return items.filter((item) => {
      if (lockedCategory && item.categorySlug !== lockedCategory) return false;
      if (lockedCollection && !item.collectionSlugs.includes(lockedCollection)) {
        return false;
      }
      return true;
    });
  }, [items, lockedCategory, lockedCollection]);

  const facets = useMemo(() => {
    const sizeSet = new Set<string>();
    const colorSet = new Set<string>();
    const audienceSet = new Set<AudienceType>();
    const availSet = new Set<AvailabilityStatus>();
    let hasCustomizable = false;

    for (const item of scopedBaseItems) {
      item.sizes.forEach((s) => sizeSet.add(s));
      item.colors.forEach((c) => colorSet.add(c));
      audienceSet.add(item.audience);
      availSet.add(item.availability);
      if (item.isCustomizable) hasCustomizable = true;
    }

    const sizeOrder = ['4', '6', '8', '10', '12', '30', '32', '34', '36', 'S', 'M', 'L', 'XL', 'XXL'];
    const sizes = Array.from(sizeSet).sort((a, b) => {
      const ia = sizeOrder.indexOf(a);
      const ib = sizeOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, 'es-CO');
    });

    const colors = Array.from(colorSet).sort((a, b) =>
      a.localeCompare(b, 'es-CO'),
    );
    const audiences = Array.from(audienceSet);
    const availabilities = Array.from(availSet);

    return { sizes, colors, audiences, availabilities, hasCustomizable };
  }, [scopedBaseItems]);

  const result = useMemo(
    () => localCatalogSearchAdapter.query(items, filters, pageSize),
    [items, filters, pageSize],
  );

  // Active chips list
  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (filters.q.trim()) {
      chips.push({
        key: 'q',
        label: `Búsqueda: “${filters.q.trim()}”`,
        onRemove: () => applyFilters((p) => ({ ...p, q: '' })),
      });
    }
    if (filters.category && !lockedCategory) {
      const name =
        categories.find((c) => c.slug === filters.category)?.name ??
        filters.category;
      chips.push({
        key: 'category',
        label: `Categoría: ${name}`,
        onRemove: () => applyFilters((p) => ({ ...p, category: '' })),
      });
    }
    if (filters.collection && !lockedCollection) {
      const name =
        collections.find((c) => c.slug === filters.collection)?.name ??
        filters.collection;
      chips.push({
        key: 'collection',
        label: `Colección: ${name}`,
        onRemove: () => applyFilters((p) => ({ ...p, collection: '' })),
      });
    }
    if (filters.size) {
      chips.push({
        key: 'size',
        label: `Talla: ${filters.size}`,
        onRemove: () => applyFilters((p) => ({ ...p, size: '' })),
      });
    }
    if (filters.color) {
      chips.push({
        key: 'color',
        label: `Color: ${filters.color}`,
        onRemove: () => applyFilters((p) => ({ ...p, color: '' })),
      });
    }
    if (filters.availability) {
      chips.push({
        key: 'availability',
        label: `Estado: ${availabilityLabel(filters.availability)}`,
        onRemove: () => applyFilters((p) => ({ ...p, availability: '' })),
      });
    }
    if (filters.audience) {
      chips.push({
        key: 'audience',
        label: `Público: ${audienceLabel(filters.audience)}`,
        onRemove: () => applyFilters((p) => ({ ...p, audience: '' })),
      });
    }
    if (filters.priceBand) {
      chips.push({
        key: 'priceBand',
        label: `Precio: ${PRICE_BAND_LABELS[filters.priceBand]}`,
        onRemove: () => applyFilters((p) => ({ ...p, priceBand: '' })),
      });
    }
    if (filters.customizableOnly) {
      chips.push({
        key: 'customizable',
        label: 'Personalizable en taller',
        onRemove: () => applyFilters((p) => ({ ...p, customizableOnly: false })),
      });
    }
    return chips;
  }, [filters, categories, collections, lockedCategory, lockedCollection]);

  const filterFormBody = (
    <div className="space-y-5">
      {!lockedCollection && collections.length > 0 && (
        <div>
          <label
            htmlFor="filter-collection"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Colección
          </label>
          <select
            id="filter-collection"
            value={filters.collection}
            onChange={(e) =>
              applyFilters((p) => ({ ...p, collection: e.target.value }))
            }
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
          >
            <option value="">Todas las colecciones</option>
            {collections.map((col) => (
              <option key={col.slug} value={col.slug}>
                {col.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {!lockedCategory && categories.length > 0 && (
        <div>
          <label
            htmlFor="filter-category"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Tipo de prenda o artículo
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) =>
              applyFilters((p) => ({ ...p, category: e.target.value }))
            }
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
          >
            <option value="">Todas las categorías</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {facets.sizes.length > 1 && (
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-[#111511]">
            Talla o medida
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {facets.sizes.map((size) => {
              const active = filters.size === size;
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    applyFilters((p) => ({
                      ...p,
                      size: p.size === size ? '' : size,
                    }))
                  }
                  className={`min-h-[38px] min-w-[40px] rounded-sm border px-2.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#111511] bg-[#111511] text-[#f2cd24]'
                      : 'border-[#b9b9ad] bg-white text-[#111511] hover:border-[#125c36]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {facets.colors.length > 1 && (
        <div>
          <label
            htmlFor="filter-color"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Color
          </label>
          <select
            id="filter-color"
            value={filters.color}
            onChange={(e) =>
              applyFilters((p) => ({ ...p, color: e.target.value }))
            }
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
          >
            <option value="">Todos los colores</option>
            {facets.colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
      )}

      {facets.availabilities.length > 1 && (
        <div>
          <label
            htmlFor="filter-availability"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Disponibilidad
          </label>
          <select
            id="filter-availability"
            value={filters.availability}
            onChange={(e) =>
              applyFilters((p) => ({
                ...p,
                availability: e.target.value as '' | AvailabilityStatus,
              }))
            }
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
          >
            <option value="">Cualquier estado</option>
            {facets.availabilities.map((status) => (
              <option key={status} value={status}>
                {availabilityLabel(status)}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="filter-price"
          className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
        >
          Rango de precio (COP)
        </label>
        <select
          id="filter-price"
          value={filters.priceBand}
          onChange={(e) =>
            applyFilters((p) => ({
              ...p,
              priceBand: e.target.value as PriceBandFilter,
            }))
          }
          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
        >
          <option value="">Todos los precios</option>
          {Object.entries(PRICE_BAND_LABELS).map(([val, label]) => (
            <option key={val} value={val}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {facets.audiences.length > 1 && (
        <div>
          <label
            htmlFor="filter-audience"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Público
          </label>
          <select
            id="filter-audience"
            value={filters.audience}
            onChange={(e) =>
              applyFilters((p) => ({
                ...p,
                audience: e.target.value as '' | AudienceType,
              }))
            }
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm text-[#111511]"
          >
            <option value="">Todos</option>
            {facets.audiences.map((aud) => (
              <option key={aud} value={aud}>
                {audienceLabel(aud)}
              </option>
            ))}
          </select>
        </div>
      )}

      {facets.hasCustomizable && (
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-sm border border-[#d9d8ce] bg-white px-3 py-2 text-sm font-medium text-[#111511]">
          <input
            type="checkbox"
            checked={filters.customizableOnly}
            onChange={(e) =>
              applyFilters((p) => ({
                ...p,
                customizableOnly: e.target.checked,
              }))
            }
            className="h-4 w-4 accent-[#125c36]"
          />
          Solo personalizables en taller
        </label>
      )}

      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={resetAllFilters}
          className="btn-outline w-full text-sm"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Search & Sort Toolbar */}
      <div className="flex flex-col gap-3 rounded-sm border border-[#d9d8ce] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <label htmlFor="catalog-search-input" className="sr-only">
            Buscar por nombre, tipo de prenda, color o sinónimo
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#565d54]"
            aria-hidden="true"
          />
          <input
            id="catalog-search-input"
            type="search"
            value={filters.q}
            onChange={(e) =>
              applyFilters((p) => ({ ...p, q: e.target.value }))
            }
            placeholder="Buscar: camiseta, suéter, esqueleto, piluso, bandera..."
            className="min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] pl-9 pr-9 text-sm text-[#111511] placeholder:text-[#565d54]"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => applyFilters((p) => ({ ...p, q: '' }))}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-xs text-[#565d54] hover:text-[#111511]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            ref={filterButtonRef}
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-sm border border-[#111511] bg-white px-3.5 text-sm font-bold text-[#111511] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filtros
            {activeChips.length > 0 && (
              <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#125c36] px-1 text-[11px] text-white">
                {activeChips.length}
              </span>
            )}
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-initial">
            <label
              htmlFor="catalog-sort"
              className="hidden text-xs font-bold uppercase tracking-wider text-[#565d54] sm:inline"
            >
              Ordenar:
            </label>
            <select
              id="catalog-sort"
              value={filters.sort}
              onChange={(e) =>
                applyFilters((p) => ({
                  ...p,
                  sort: e.target.value as CatalogSortOption,
                }))
              }
              className="min-h-[44px] min-w-0 w-full rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm font-semibold text-[#111511] sm:w-auto"
            >
              {Object.entries(SORT_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count + Active Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="text-sm font-semibold text-[#565d54]"
        >
          {hydrated ? (
            <>
              Mostrando{' '}
              <span className="font-extrabold text-[#111511]">
                {result.totalCount}
              </span>{' '}
              {result.totalCount === 1 ? 'referencia' : 'referencias'}
            </>
          ) : (
            `Mostrando ${result.totalCount} referencias`
          )}
        </p>

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm bg-[#e8f2ec] px-2.5 py-1 text-xs font-bold text-[#125c36] hover:bg-[#125c36] hover:text-white"
              >
                {chip.label}
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-bold text-[#111511] underline underline-offset-4 hover:text-[#125c36]"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Main Grid with Desktop Filter Sidebar */}
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside
          aria-label="Filtros de catálogo"
          className="hidden h-fit rounded-sm border border-[#d9d8ce] bg-white p-5 lg:block"
        >
          <h2 className="mb-4 font-display text-xl font-bold uppercase tracking-wide text-[#111511]">
            Filtrar catálogo
          </h2>
          {filterFormBody}
        </aside>

        <div>
          {result.items.length === 0 ? (
            <div className="rounded-sm border border-[#d9d8ce] bg-white px-6 py-14 text-center">
              <p className="font-display text-3xl font-bold uppercase text-[#111511]">
                No encontramos coincidencias
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#565d54]">
                Prueba limpiando alguno de los filtros activos o buscando con otra palabra (por ejemplo: “suéter”, “esqueleto”, “piluso” o “bandera”).
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="btn-green"
                >
                  Limpiar filtros
                </button>
                <a href="/taller#cotizar" className="btn-outline">
                  Cotizar diseño en el taller
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {result.items.map((item) => {
                  const priceText =
                    item.priceMode === 'quote' || item.displayPriceCop === null
                      ? 'Cotizar'
                      : item.priceMode === 'from'
                        ? `Desde ${formatCop(item.displayPriceCop)}`
                        : formatCop(item.displayPriceCop);

                  const availBadgeStyle =
                    item.availability === 'available'
                      ? 'bg-[#e4f3ea] text-[#0d4b2a] border-[#b7dec5]'
                      : item.availability === 'madeToOrder'
                        ? 'bg-[#fdf2cc] text-[#6a4c00] border-[#e8cf7a]'
                        : 'bg-[#ecece6] text-[#4c514a] border-[#cdcdc4]';

                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden rounded-sm border border-[#d9d8ce] bg-white transition-colors hover:border-[#125c36]"
                    >
                      <a
                        href={`/productos/${item.slug}`}
                        className="relative block aspect-[4/5] overflow-hidden bg-[#efeee6]"
                      >
                        <img
                          src={item.thumbnail.url}
                          alt={item.thumbnail.alt}
                          width={item.thumbnail.width}
                          height={item.thumbnail.height}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
                          {item.badge && (
                            <span className="rounded-xs bg-[#111511] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#f2cd24]">
                              {item.badge}
                            </span>
                          )}
                          {isDemoPreview && item.thumbnail.isIllustrative && (
                            <span className="rounded-xs bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#565d54]">
                              Ilustrativa
                            </span>
                          )}
                        </div>
                      </a>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center rounded-xs border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${availBadgeStyle}`}
                            >
                              {availabilityLabel(item.availability)}
                            </span>
                            {item.colors.length > 1 && (
                              <span className="text-xs font-medium text-[#565d54]">
                                {item.colors.length} colores
                              </span>
                            )}
                          </div>

                          <h3 className="font-sans text-base font-bold leading-snug text-[#111511]">
                            <a
                              href={`/productos/${item.slug}`}
                              className="underline-offset-4 hover:text-[#125c36] hover:underline"
                            >
                              {item.name}
                            </a>
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#565d54]">
                            {item.shortDescription}
                          </p>
                        </div>

                        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#efeee6] pt-3">
                          <div>
                            <span
                              className={`text-base font-extrabold ${
                                item.priceMode === 'quote'
                                  ? 'text-[#125c36]'
                                  : 'text-[#111511]'
                              }`}
                            >
                              {priceText}
                            </span>
                            {isDemoPreview && item.priceMode !== 'quote' && (
                              <span className="block text-[10px] font-medium text-[#565d54]">
                                Precio ilustrativo
                              </span>
                            )}
                          </div>
                          <a
                            href={`/productos/${item.slug}`}
                            className="inline-flex min-h-[38px] items-center rounded-sm border border-[#111511] px-3 text-xs font-bold uppercase tracking-wide text-[#111511] transition-colors hover:bg-[#111511] hover:text-[#f7f6f0]"
                          >
                            Ver detalles
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Explicit Pagination */}
              {result.totalPages > 1 && (
                <nav
                  aria-label="Paginación del catálogo"
                  className="mt-8 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={result.page <= 1}
                    onClick={() =>
                      applyFilters((p) => ({ ...p, page: result.page - 1 }), false)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm font-bold text-[#111511] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Anterior
                  </button>

                  {Array.from({ length: result.totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    const current = pageNum === result.page;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        aria-current={current ? 'page' : undefined}
                        onClick={() =>
                          applyFilters((p) => ({ ...p, page: pageNum }), false)
                        }
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border text-sm font-bold ${
                          current
                            ? 'border-[#111511] bg-[#111511] text-[#f2cd24]'
                            : 'border-[#b9b9ad] bg-white text-[#111511] hover:border-[#125c36]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    disabled={result.page >= result.totalPages}
                    onClick={() =>
                      applyFilters((p) => ({ ...p, page: result.page + 1 }), false)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-sm border border-[#b9b9ad] bg-white px-3 text-sm font-bold text-[#111511] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/65 lg:hidden"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filtros del catálogo"
            className="flex h-full w-full max-w-sm flex-col bg-[#f7f6f0] shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[#111511] px-5 py-4 text-[#f7f6f0]">
              <h2 className="font-display text-2xl font-bold uppercase">
                Filtrar catálogo
              </h2>
              <button
                type="button"
                data-close-filters="true"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm hover:bg-white/10"
                aria-label="Cerrar filtros"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterFormBody}</div>
            <div className="flex gap-2.5 border-t border-[#d9d8ce] bg-white p-4">
              <button
                type="button"
                onClick={() => {
                  resetAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="btn-outline flex-1 text-sm"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-primary flex-1 text-sm"
              >
                Ver {result.totalCount} resultados
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
