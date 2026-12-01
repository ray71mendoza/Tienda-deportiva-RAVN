import { createClient, type SanityClient } from '@sanity/client';
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from '@sanity/image-url';
import type {
  Category,
  Collection,
  FaqItem,
  HomePageContent,
  MediaAsset,
  OrganizationContent,
  PolicyPageContent,
  Product,
  ServiceItem,
  SiteSettings,
  SizeGuide,
  SocialProject,
} from '@/domain/types';
import { getRuntimeEnvConfig, normalizeWhatsAppNumber } from '@/lib/config';

export function isSanityConfigured(): boolean {
  const env = getRuntimeEnvConfig();
  return Boolean(env.sanityProjectId && env.sanityDataset);
}

export function createPublishedSanityClient(): SanityClient | null {
  const env = getRuntimeEnvConfig();
  if (!env.sanityProjectId) return null;

  return createClient({
    projectId: env.sanityProjectId,
    dataset: env.sanityDataset,
    apiVersion: env.sanityApiVersion,
    // Always fetch strictly published content on public routes (never drafts)
    perspective: 'published',
    useCdn: !env.sanityReadToken,
    token: env.sanityReadToken,
  });
}

function buildSanityImage(
  client: SanityClient,
  rawImage: unknown,
  fallbackUrl: string,
  width = 800,
  height = 1000,
): MediaAsset {
  if (!rawImage || typeof rawImage !== 'object') {
    return {
      url: fallbackUrl,
      alt: 'Imagen referencial del catálogo',
      width,
      height,
      kind: 'illustrative',
      isIllustrative: true,
    };
  }
  const imgObj = rawImage as Record<string, unknown>;
  const builder = createImageUrlBuilder(client);
  let url = fallbackUrl;
  if (imgObj.asset) {
    url = builder
      .image(rawImage as SanityImageSource)
      .width(width)
      .height(height)
      .auto('format')
      .quality(82)
      .url();
  }

  return {
    url,
    alt:
      typeof imgObj.alt === 'string' && imgObj.alt.trim()
        ? imgObj.alt.trim()
        : 'Imagen de producto',
    width,
    height,
    kind:
      imgObj.kind === 'product' ||
      imgObj.kind === 'lifestyle' ||
      imgObj.kind === 'campaign' ||
      imgObj.kind === 'community'
        ? imgObj.kind
        : 'illustrative',
    isIllustrative: Boolean(imgObj.isIllustrative),
    caption: typeof imgObj.caption === 'string' ? imgObj.caption : undefined,
  };
}

export interface SanitySiteBundle {
  siteSettings: Partial<SiteSettings> | null;
  homePage: Partial<HomePageContent> | null;
  categories: Category[];
  collections: Collection[];
  products: Product[];
  services: ServiceItem[];
  organization: OrganizationContent | null;
  socialProjects: SocialProject[];
  faqs: FaqItem[];
  sizeGuides: SizeGuide[];
  policyPages: Partial<Record<'privacidad' | 'envios-y-cambios', PolicyPageContent>>;
}

const BUNDLE_GROQ = `{
  "siteSettings": *[_type == "siteSettings"][0]{
    brandName,
    isProvisionalBrand,
    supporterOrgName,
    tagline,
    city,
    whatsappNumber,
    businessEmail,
    address,
    hours,
    deliverySummary,
    socialLinks,
    announcement,
    seoDefaultTitle,
    seoDefaultDescription
  },
  "homePage": *[_type == "homePage"][0]{
    heroEyebrow,
    heroHeadline,
    heroSubtitle,
    heroPrimaryCtaLabel,
    heroPrimaryCtaHref,
    heroSecondaryCtaLabel,
    heroSecondaryCtaHref,
    heroImage,
    editorialStoryEyebrow,
    editorialStoryHeadline,
    editorialStoryBody,
    editorialStoryCtaLabel,
    editorialStoryCtaHref,
    editorialStoryImage,
    workshopSectionEyebrow,
    workshopSectionHeadline,
    workshopSectionBody,
    communitySectionEyebrow,
    communitySectionHeadline,
    communitySectionBody,
    provenance
  },
  "categories": *[_type == "category"] | order(order asc){
    "id": _id,
    "slug": slug.current,
    name,
    description,
    order,
    image,
    provenance
  },
  "collections": *[_type == "collection"] | order(order asc){
    "id": _id,
    "slug": slug.current,
    name,
    eyebrow,
    shortDescription,
    story,
    order,
    featured,
    image,
    provenance
  },
  "products": *[_type == "product"] | order(featured desc, featuredOrder asc, publishedAt desc){
    "id": coalesce(productId, _id),
    "slug": slug.current,
    name,
    shortDescription,
    description,
    "categorySlug": category->slug.current,
    "collectionSlugs": collections[]->slug.current,
    audience,
    priceMode,
    basePriceCop,
    availability,
    leadTimeNote,
    isCustomizable,
    customizationNote,
    searchSynonyms,
    badge,
    featured,
    featuredOrder,
    publishedAt,
    "sizeGuideSlug": sizeGuide->slug.current,
    images,
    specifications,
    variants[]{
      "id": coalesce(variantId, _key),
      sku,
      size,
      color,
      colorHex,
      priceCop,
      availability,
      leadTimeNote,
      image
    },
    provenance
  },
  "services": *[_type == "service"] | order(order asc){
    "id": _id,
    "slug": slug.current,
    title,
    shortDescription,
    description,
    status,
    inquiryType,
    useCases,
    examples,
    image,
    order,
    provenance
  },
  "organization": *[_type == "organizationPage"][0]{
    headline,
    intro,
    enterpriseStory,
    cityConnection,
    mission,
    values,
    pendingFactsNotice,
    heroImage,
    provenance
  },
  "socialProjects": *[_type == "socialProject"] | order(period desc){
    "id": _id,
    "slug": slug.current,
    title,
    status,
    period,
    location,
    summary,
    body,
    approvedOutcomes,
    coverImage,
    gallery,
    provenance
  },
  "faqs": *[_type == "faq"] | order(order asc){
    "id": _id,
    category,
    question,
    answer,
    order,
    provenance
  },
  "sizeGuides": *[_type == "sizeGuide"]{
    "slug": slug.current,
    title,
    garmentScope,
    note,
    isIllustrative,
    columns,
    "rows": rows[]{ "cells": cells },
    howToMeasure,
    provenance
  },
  "policyPages": *[_type == "policyPage"]{
    "slug": slug.current,
    title,
    subtitle,
    status,
    lastUpdatedNote,
    sections,
    provenance
  }
}`;

export async function fetchSanityBundle(): Promise<SanitySiteBundle | null> {
  const client = createPublishedSanityClient();
  if (!client) return null;

  const raw = await client.fetch<Record<string, unknown>>(BUNDLE_GROQ);
  const rawSettings = raw.siteSettings as Record<string, unknown> | null;
  const rawCategories = (raw.categories as Record<string, unknown>[]) ?? [];
  const rawCollections = (raw.collections as Record<string, unknown>[]) ?? [];
  const rawProducts = (raw.products as Record<string, unknown>[]) ?? [];
  const rawServices = (raw.services as Record<string, unknown>[]) ?? [];
  const rawOrg = raw.organization as Record<string, unknown> | null;
  const rawProjects = (raw.socialProjects as Record<string, unknown>[]) ?? [];
  const rawFaqs = (raw.faqs as Record<string, unknown>[]) ?? [];
  const rawGuides = (raw.sizeGuides as Record<string, unknown>[]) ?? [];
  const rawPolicies = (raw.policyPages as Record<string, unknown>[]) ?? [];

  const policyMap: Partial<
    Record<'privacidad' | 'envios-y-cambios', PolicyPageContent>
  > = {};
  for (const p of rawPolicies) {
    if (p.slug === 'privacidad' || p.slug === 'envios-y-cambios') {
      policyMap[p.slug] = {
        slug: p.slug,
        title: String(p.title ?? ''),
        subtitle: String(p.subtitle ?? ''),
        status: p.status === 'approved' ? 'approved' : 'draft',
        lastUpdatedNote: String(p.lastUpdatedNote ?? ''),
        sections: Array.isArray(p.sections)
          ? (p.sections as { heading: string; paragraphs: string[] }[])
          : [],
        provenance: p.provenance === 'verified' ? 'verified' : 'demo',
      };
    }
  }

  return {
    siteSettings: rawSettings
      ? {
          brandName:
            typeof rawSettings.brandName === 'string'
              ? rawSettings.brandName
              : undefined,
          isProvisionalBrand: Boolean(rawSettings.isProvisionalBrand),
          supporterOrgName:
            typeof rawSettings.supporterOrgName === 'string'
              ? rawSettings.supporterOrgName
              : undefined,
          tagline:
            typeof rawSettings.tagline === 'string'
              ? rawSettings.tagline
              : undefined,
          city:
            typeof rawSettings.city === 'string' ? rawSettings.city : undefined,
          whatsappNumber: normalizeWhatsAppNumber(
            typeof rawSettings.whatsappNumber === 'string'
              ? rawSettings.whatsappNumber
              : undefined,
          ),
          businessEmail:
            typeof rawSettings.businessEmail === 'string'
              ? rawSettings.businessEmail
              : undefined,
          address:
            typeof rawSettings.address === 'string'
              ? rawSettings.address
              : undefined,
          hours:
            typeof rawSettings.hours === 'string' ? rawSettings.hours : undefined,
          deliverySummary:
            typeof rawSettings.deliverySummary === 'string'
              ? rawSettings.deliverySummary
              : undefined,
          socialLinks:
            (rawSettings.socialLinks as SiteSettings['socialLinks']) ?? {},
          announcement:
            (rawSettings.announcement as SiteSettings['announcement']) ?? {
              enabled: false,
              text: '',
            },
          seoDefaultTitle:
            typeof rawSettings.seoDefaultTitle === 'string'
              ? rawSettings.seoDefaultTitle
              : undefined,
          seoDefaultDescription:
            typeof rawSettings.seoDefaultDescription === 'string'
              ? rawSettings.seoDefaultDescription
              : undefined,
        }
      : null,
    homePage: raw.homePage
      ? {
          ...(raw.homePage as Partial<HomePageContent>),
          heroImage: buildSanityImage(
            client,
            (raw.homePage as Record<string, unknown>).heroImage,
            '/images/editorial/hero-tribuna.jpg',
            1600,
            900,
          ),
          editorialStoryImage: buildSanityImage(
            client,
            (raw.homePage as Record<string, unknown>).editorialStoryImage,
            '/images/editorial/editorial-clima-caribe.jpg',
            1600,
            900,
          ),
        }
      : null,
    categories: rawCategories.map((c) => ({
      id: String(c.id),
      slug: String(c.slug),
      name: String(c.name),
      description: String(c.description ?? ''),
      order: Number(c.order ?? 99),
      image: buildSanityImage(
        client,
        c.image,
        '/images/catalog/placeholder-jersey.svg',
        800,
        1000,
      ),
      provenance: c.provenance === 'verified' ? 'verified' : 'demo',
    })),
    collections: rawCollections.map((c) => ({
      id: String(c.id),
      slug: String(c.slug),
      name: String(c.name),
      eyebrow: String(c.eyebrow ?? ''),
      shortDescription: String(c.shortDescription ?? ''),
      story: String(c.story ?? ''),
      order: Number(c.order ?? 99),
      featured: Boolean(c.featured),
      image: buildSanityImage(
        client,
        c.image,
        '/images/catalog/cat-tribuna.svg',
        960,
        720,
      ),
      provenance: c.provenance === 'verified' ? 'verified' : 'demo',
    })),
    products: rawProducts.map((p) => ({
      id: String(p.id),
      slug: String(p.slug),
      name: String(p.name),
      shortDescription: String(p.shortDescription ?? ''),
      description: String(p.description ?? ''),
      categorySlug: String(p.categorySlug ?? 'camisetas-y-esqueletos'),
      collectionSlugs: Array.isArray(p.collectionSlugs)
        ? p.collectionSlugs.filter((s): s is string => typeof s === 'string')
        : [],
      audience: (p.audience as Product['audience']) ?? 'unisex',
      priceMode: (p.priceMode as Product['priceMode']) ?? 'fixed',
      basePriceCop:
        typeof p.basePriceCop === 'number' ? Math.round(p.basePriceCop) : null,
      availability:
        (p.availability as Product['availability']) ?? 'available',
      leadTimeNote:
        typeof p.leadTimeNote === 'string' ? p.leadTimeNote : undefined,
      isCustomizable: Boolean(p.isCustomizable),
      customizationNote:
        typeof p.customizationNote === 'string'
          ? p.customizationNote
          : undefined,
      searchSynonyms: Array.isArray(p.searchSynonyms)
        ? p.searchSynonyms.filter((s): s is string => typeof s === 'string')
        : [],
      badge: typeof p.badge === 'string' ? p.badge : undefined,
      featured: Boolean(p.featured),
      featuredOrder:
        typeof p.featuredOrder === 'number' ? p.featuredOrder : undefined,
      publishedAt:
        typeof p.publishedAt === 'string' ? p.publishedAt : '2026-01-01',
      sizeGuideSlug:
        typeof p.sizeGuideSlug === 'string' ? p.sizeGuideSlug : undefined,
      images: Array.isArray(p.images) && p.images.length > 0
        ? p.images.map((img) =>
            buildSanityImage(
              client,
              img,
              '/images/catalog/placeholder-jersey.svg',
              800,
              1000,
            ),
          )
        : [
            buildSanityImage(
              client,
              null,
              '/images/catalog/placeholder-jersey.svg',
              800,
              1000,
            ),
          ],
      specifications:
        (p.specifications as Product['specifications']) ?? {},
      variants: Array.isArray(p.variants)
        ? (p.variants as Record<string, unknown>[]).map((v) => ({
            id: String(v.id),
            sku: String(v.sku ?? v.id),
            size: String(v.size ?? 'Única'),
            color: String(v.color ?? 'Estándar'),
            colorHex:
              typeof v.colorHex === 'string' ? v.colorHex : undefined,
            priceCop:
              typeof v.priceCop === 'number' ? Math.round(v.priceCop) : undefined,
            availability:
              (v.availability as Product['availability']) ?? 'available',
            leadTimeNote:
              typeof v.leadTimeNote === 'string' ? v.leadTimeNote : undefined,
          }))
        : [],
      provenance: p.provenance === 'verified' ? 'verified' : 'demo',
    })),
    services: rawServices.map((s) => ({
      id: String(s.id),
      slug: String(s.slug),
      title: String(s.title),
      shortDescription: String(s.shortDescription ?? ''),
      description: String(s.description ?? ''),
      status: s.status === 'prospective' ? 'prospective' : 'confirmed',
      inquiryType: s.inquiryType === 'advisory' ? 'advisory' : 'textile',
      useCases: Array.isArray(s.useCases)
        ? s.useCases.filter((u): u is string => typeof u === 'string')
        : [],
      examples: Array.isArray(s.examples)
        ? s.examples.filter((e): e is string => typeof e === 'string')
        : [],
      image: buildSanityImage(
        client,
        s.image,
        '/images/editorial/taller-textil.jpg',
        1200,
        900,
      ),
      order: Number(s.order ?? 99),
      provenance: s.provenance === 'verified' ? 'verified' : 'demo',
    })),
    organization: rawOrg
      ? {
          headline: String(rawOrg.headline ?? ''),
          intro: String(rawOrg.intro ?? ''),
          enterpriseStory: Array.isArray(rawOrg.enterpriseStory)
            ? rawOrg.enterpriseStory.filter(
                (p): p is string => typeof p === 'string',
              )
            : [],
          cityConnection: String(rawOrg.cityConnection ?? ''),
          mission:
            typeof rawOrg.mission === 'string' ? rawOrg.mission : undefined,
          values: Array.isArray(rawOrg.values)
            ? (rawOrg.values as { title: string; description: string }[])
            : [],
          pendingFactsNotice:
            typeof rawOrg.pendingFactsNotice === 'string'
              ? rawOrg.pendingFactsNotice
              : undefined,
          heroImage: buildSanityImage(
            client,
            rawOrg.heroImage,
            '/images/editorial/taller-textil.jpg',
            1200,
            900,
          ),
          provenance: rawOrg.provenance === 'verified' ? 'verified' : 'demo',
        }
      : null,
    socialProjects: rawProjects.map((pr) => ({
      id: String(pr.id),
      slug: String(pr.slug),
      title: String(pr.title),
      status:
        pr.status === 'en-curso' ||
        pr.status === 'finalizado' ||
        pr.status === 'planeado'
          ? pr.status
          : 'planeado',
      period: typeof pr.period === 'string' ? pr.period : undefined,
      location: typeof pr.location === 'string' ? pr.location : undefined,
      summary: String(pr.summary ?? ''),
      body: Array.isArray(pr.body)
        ? pr.body.filter((b): b is string => typeof b === 'string')
        : [],
      approvedOutcomes: Array.isArray(pr.approvedOutcomes)
        ? pr.approvedOutcomes.filter((o): o is string => typeof o === 'string')
        : undefined,
      coverImage: pr.coverImage
        ? buildSanityImage(
            client,
            pr.coverImage,
            '/images/editorial/taller-textil.jpg',
            1200,
            800,
          )
        : undefined,
      gallery: Array.isArray(pr.gallery)
        ? pr.gallery.map((g) =>
            buildSanityImage(
              client,
              g,
              '/images/editorial/taller-textil.jpg',
              1200,
              800,
            ),
          )
        : undefined,
      provenance: pr.provenance === 'verified' ? 'verified' : 'demo',
    })),
    faqs: rawFaqs.map((f) => ({
      id: String(f.id),
      category:
        f.category === 'pedidos' ||
        f.category === 'tallas' ||
        f.category === 'taller' ||
        f.category === 'envios'
          ? f.category
          : 'pedidos',
      question: String(f.question),
      answer: String(f.answer),
      order: Number(f.order ?? 99),
      provenance: f.provenance === 'verified' ? 'verified' : 'demo',
    })),
    sizeGuides: rawGuides.map((g) => ({
      slug: String(g.slug),
      title: String(g.title),
      garmentScope: String(g.garmentScope ?? ''),
      note: String(g.note ?? ''),
      isIllustrative: Boolean(g.isIllustrative),
      columns: Array.isArray(g.columns)
        ? g.columns.filter((c): c is string => typeof c === 'string')
        : [],
      rows: Array.isArray(g.rows)
        ? (g.rows as { cells?: string[] }[]).map((r) =>
            Array.isArray(r.cells) ? r.cells : [],
          )
        : [],
      howToMeasure: Array.isArray(g.howToMeasure)
        ? g.howToMeasure.filter((m): m is string => typeof m === 'string')
        : [],
      provenance: g.provenance === 'verified' ? 'verified' : 'demo',
    })),
    policyPages: policyMap,
  };
}
