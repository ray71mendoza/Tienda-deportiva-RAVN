import type {
  CartCatalogSnapshotItem,
  Category,
  Collection,
  ContentProvenance,
  FaqItem,
  HomePageContent,
  OrganizationContent,
  PolicyPageContent,
  Product,
  ServiceItem,
  SiteSettings,
  SizeGuide,
  SocialProject,
} from '@/domain/types';
import { getRuntimeEnvConfig } from '@/lib/config';
import { getVariantPriceCop } from '@/lib/pricing';
import { DEMO_ORGANIZATION, DEMO_SOCIAL_PROJECTS } from './fixtures/organization';
import { DEMO_PRODUCTS } from './fixtures/products';
import { DEMO_SERVICES } from './fixtures/services';
import { DEMO_HOME_PAGE, getDemoSiteSettings } from './fixtures/site';
import { DEMO_FAQS, DEMO_POLICY_PAGES, DEMO_SIZE_GUIDES } from './fixtures/support';
import { DEMO_CATEGORIES, DEMO_COLLECTIONS } from './fixtures/taxonomy';
import { fetchSanityBundle, isSanityConfigured } from './sanity-client';

export interface NormalizedStoreData {
  site: SiteSettings;
  homePage: HomePageContent;
  categories: Category[];
  collections: Collection[];
  products: Product[];
  services: ServiceItem[];
  organization: OrganizationContent;
  socialProjects: SocialProject[];
  faqs: FaqItem[];
  sizeGuides: SizeGuide[];
  policyPages: Record<'privacidad' | 'envios-y-cambios', PolicyPageContent>;
}

/**
 * Production safety filter: prevents demo-provenance records from ever leaking
 * into a production build.
 */
export function filterByEnvironmentProvenance<
  T extends { provenance: ContentProvenance },
>(records: T[], environment: 'preview' | 'production'): T[] {
  if (environment === 'production') {
    return records.filter((r) => r.provenance === 'verified');
  }
  return records;
}

export function assertProductionReadiness(data: NormalizedStoreData): string[] {
  const issues: string[] = [];
  if (data.site.environment !== 'production') return issues;

  if (data.site.contentSource !== 'sanity') {
    issues.push(
      'Producción requiere conexión a Sanity CMS (PUBLIC_SANITY_PROJECT_ID). No se permite desplegar fixtures locales de demostración.',
    );
  }
  if (data.site.isProvisionalBrand) {
    issues.push(
      'La marca aún está marcada como provisional en siteSettings. Confirma el nombre definitivo antes de lanzar.',
    );
  }
  if (!data.site.whatsappNumber) {
    issues.push(
      'Falta configurar un número verificado de WhatsApp (PUBLIC_WHATSAPP_NUMBER o siteSettings.whatsappNumber).',
    );
  }
  if (data.products.length === 0) {
    issues.push(
      'No existen productos con provenance="verified" publicados en Sanity para producción.',
    );
  }
  if (data.policyPages.privacidad.status !== 'approved') {
    issues.push(
      'La página de Política de privacidad aún está en borrador (status != "approved").',
    );
  }
  if (data.policyPages['envios-y-cambios'].status !== 'approved') {
    issues.push(
      'La página de Envíos y cambios aún está en borrador (status != "approved").',
    );
  }

  return issues;
}

let cachedPromise: Promise<NormalizedStoreData> | null = null;

async function loadNormalizedStoreDataUncached(): Promise<NormalizedStoreData> {
  const env = getRuntimeEnvConfig();
  const demoSite = getDemoSiteSettings();

  if (isSanityConfigured()) {
    const bundle = await fetchSanityBundle();
    if (bundle) {
      const site: SiteSettings = {
        ...demoSite,
        ...(bundle.siteSettings ?? {}),
        whatsappNumber:
          bundle.siteSettings?.whatsappNumber ?? env.whatsappNumber,
        siteUrl: env.siteUrl,
        environment: env.siteEnv,
        contentSource: 'sanity',
      };

      const rawData: NormalizedStoreData = {
        site,
        homePage: {
          ...DEMO_HOME_PAGE,
          ...(bundle.homePage ?? {}),
        },
        categories: filterByEnvironmentProvenance(
          bundle.categories,
          env.siteEnv,
        ),
        collections: filterByEnvironmentProvenance(
          bundle.collections,
          env.siteEnv,
        ),
        products: filterByEnvironmentProvenance(bundle.products, env.siteEnv),
        services: filterByEnvironmentProvenance(bundle.services, env.siteEnv),
        organization: bundle.organization ?? DEMO_ORGANIZATION,
        socialProjects: filterByEnvironmentProvenance(
          bundle.socialProjects,
          env.siteEnv,
        ),
        faqs: filterByEnvironmentProvenance(bundle.faqs, env.siteEnv),
        sizeGuides: filterByEnvironmentProvenance(
          bundle.sizeGuides,
          env.siteEnv,
        ),
        policyPages: {
          privacidad:
            bundle.policyPages.privacidad ?? DEMO_POLICY_PAGES.privacidad,
          'envios-y-cambios':
            bundle.policyPages['envios-y-cambios'] ??
            DEMO_POLICY_PAGES['envios-y-cambios'],
        },
      };

      if (env.siteEnv === 'production') {
        const issues = assertProductionReadiness(rawData);
        if (issues.length > 0) {
          throw new Error(
            `Compilación de producción bloqueada por validación de contenido:\n- ${issues.join('\n- ')}`,
          );
        }
      }

      return rawData;
    }
  }

  // Deterministic local fixtures fallback (allowed ONLY in preview)
  if (env.siteEnv === 'production') {
    throw new Error(
      'PUBLIC_SITE_ENV=production requiere credenciales válidas de Sanity CMS. Los datos locales de demostración están bloqueados en producción.',
    );
  }

  return {
    site: demoSite,
    homePage: DEMO_HOME_PAGE,
    categories: DEMO_CATEGORIES,
    collections: DEMO_COLLECTIONS,
    products: DEMO_PRODUCTS,
    services: DEMO_SERVICES,
    organization: DEMO_ORGANIZATION,
    socialProjects: DEMO_SOCIAL_PROJECTS,
    faqs: DEMO_FAQS,
    sizeGuides: DEMO_SIZE_GUIDES,
    policyPages: DEMO_POLICY_PAGES,
  };
}

export async function getStoreData(): Promise<NormalizedStoreData> {
  if (!cachedPromise) {
    cachedPromise = loadNormalizedStoreDataUncached();
  }
  return cachedPromise;
}

export function buildCartCatalogSnapshot(
  products: Product[],
): CartCatalogSnapshotItem[] {
  return products.map((product) => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    priceMode: product.priceMode,
    variants: product.variants.map((v) => ({
      id: v.id,
      sku: v.sku,
      size: v.size,
      color: v.color,
      priceCop: getVariantPriceCop(product, v),
      availability: v.availability,
    })),
  }));
}

export function getRelatedProducts(
  product: Product,
  allProducts: Product[],
  limit = 4,
): Product[] {
  return allProducts
    .filter((candidate) => candidate.id !== product.id)
    .sort((a, b) => {
      const aSameCategory = a.categorySlug === product.categorySlug ? 2 : 0;
      const bSameCategory = b.categorySlug === product.categorySlug ? 2 : 0;
      const aSharedCol = a.collectionSlugs.some((c) =>
        product.collectionSlugs.includes(c),
      )
        ? 1
        : 0;
      const bSharedCol = b.collectionSlugs.some((c) =>
        product.collectionSlugs.includes(c),
      )
        ? 1
        : 0;
      const scoreDiff =
        bSameCategory + bSharedCol - (aSameCategory + aSharedCol);
      if (scoreDiff !== 0) return scoreDiff;
      return b.publishedAt.localeCompare(a.publishedAt);
    })
    .slice(0, limit);
}
