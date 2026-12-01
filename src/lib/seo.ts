import type { Product, SiteSettings } from '@/domain/types';
import { buildCanonicalUrl } from './format';
import { getProductDisplayPriceCop } from './pricing';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  siteUrl: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: buildCanonicalUrl(siteUrl, item.href) } : {}),
    })),
  };
}

/**
 * Emits truthful Product JSON-LD strictly for verified products in production.
 * Demo products never emit fake commercial offers or ratings.
 */
export function buildProductJsonLd(
  product: Product,
  site: SiteSettings,
): Record<string, unknown> | null {
  if (product.provenance !== 'verified' || site.environment !== 'production') {
    return null;
  }

  const productUrl = buildCanonicalUrl(site.siteUrl, `/productos/${product.slug}`);
  const images = product.images.map((img) =>
    img.url.startsWith('http') ? img.url : buildCanonicalUrl(site.siteUrl, img.url),
  );

  const displayPrice = getProductDisplayPriceCop(product);
  const schemaAvailability =
    product.availability === 'available'
      ? 'https://schema.org/InStock'
      : product.availability === 'madeToOrder'
        ? 'https://schema.org/MadeToOrder'
        : 'https://schema.org/OutOfStock';

  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    sku: product.variants[0]?.sku ?? product.id,
    image: images,
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: site.brandName,
    },
  };

  if (product.priceMode !== 'quote' && displayPrice !== null) {
    base.offers = {
      '@type': 'Offer',
      priceCurrency: 'COP',
      price: displayPrice,
      availability: schemaAvailability,
      url: productUrl,
    };
  }

  return base;
}
