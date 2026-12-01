export type ContentProvenance = 'demo' | 'verified';

export type AvailabilityStatus = 'available' | 'soldOut' | 'madeToOrder';

export type PriceMode = 'fixed' | 'from' | 'quote';

export type AudienceType =
  | 'unisex'
  | 'adulto'
  | 'infantil'
  | 'mascotas'
  | 'hinchada';

export type ImageKind =
  | 'product'
  | 'lifestyle'
  | 'campaign'
  | 'community'
  | 'illustrative';

export interface MediaAsset {
  url: string;
  alt: string;
  width: number;
  height: number;
  kind: ImageKind;
  isIllustrative: boolean;
  caption?: string;
}

export interface ProductVariant {
  /** Stable identifier independent of array index or editable display name */
  id: string;
  sku: string;
  size: string;
  color: string;
  colorHex?: string;
  /** Optional integer COP override; falls back to product.basePriceCop when omitted */
  priceCop?: number;
  availability: AvailabilityStatus;
  /** Optional lead time text when availability is madeToOrder */
  leadTimeNote?: string;
  image?: MediaAsset;
}

export interface ProductSpecifications {
  material?: string;
  fit?: string;
  care?: string;
  productionMode?: string;
  dimensions?: string;
  originNote?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  collectionSlugs: string[];
  audience: AudienceType;
  priceMode: PriceMode;
  /** Integer COP amount for fixed/from items; null for quote-only items */
  basePriceCop: number | null;
  availability: AvailabilityStatus;
  /** Verified lead time only when supplied */
  leadTimeNote?: string;
  isCustomizable: boolean;
  customizationNote?: string;
  /** Local Colombian search synonyms (e.g., "suéter", "piluso", "esqueleto") */
  searchSynonyms: string[];
  badge?: string;
  featured: boolean;
  featuredOrder?: number;
  publishedAt: string;
  sizeGuideSlug?: string;
  images: MediaAsset[];
  specifications: ProductSpecifications;
  variants: ProductVariant[];
  provenance: ContentProvenance;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  order: number;
  image: MediaAsset;
  provenance: ContentProvenance;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  story: string;
  order: number;
  image: MediaAsset;
  featured: boolean;
  provenance: ContentProvenance;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  status: 'confirmed' | 'prospective';
  inquiryType: 'textile' | 'advisory';
  useCases: string[];
  examples: string[];
  image: MediaAsset;
  order: number;
  provenance: ContentProvenance;
}

export interface SocialProject {
  id: string;
  slug: string;
  title: string;
  status: 'en-curso' | 'finalizado' | 'planeado';
  period?: string;
  location?: string;
  summary: string;
  body: string[];
  approvedOutcomes?: string[];
  coverImage?: MediaAsset;
  gallery?: MediaAsset[];
  provenance: ContentProvenance;
}

export interface OrganizationContent {
  headline: string;
  intro: string;
  enterpriseStory: string[];
  cityConnection: string;
  mission?: string;
  values: { title: string; description: string }[];
  pendingFactsNotice?: string;
  heroImage: MediaAsset;
  provenance: ContentProvenance;
}

export interface FaqItem {
  id: string;
  category: 'pedidos' | 'tallas' | 'taller' | 'envios';
  question: string;
  answer: string;
  order: number;
  provenance: ContentProvenance;
}

export interface SizeGuide {
  slug: string;
  title: string;
  garmentScope: string;
  note: string;
  isIllustrative: boolean;
  columns: string[];
  rows: string[][];
  howToMeasure: string[];
  provenance: ContentProvenance;
}

export interface PolicyPageContent {
  slug: 'privacidad' | 'envios-y-cambios';
  title: string;
  subtitle: string;
  status: 'draft' | 'approved';
  lastUpdatedNote: string;
  sections: { heading: string; paragraphs: string[] }[];
  provenance: ContentProvenance;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  x?: string;
}

export interface AnnouncementBanner {
  enabled: boolean;
  text: string;
  href?: string;
  ctaLabel?: string;
}

export interface SiteSettings {
  brandName: string;
  isProvisionalBrand: boolean;
  supporterOrgName?: string;
  tagline: string;
  city: string;
  whatsappNumber?: string;
  businessEmail?: string;
  address?: string;
  hours?: string;
  deliverySummary?: string;
  socialLinks: SocialLinks;
  announcement: AnnouncementBanner;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  siteUrl: string;
  environment: 'preview' | 'production';
  contentSource: 'sanity' | 'fixtures';
}

export interface HomePageContent {
  heroEyebrow: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaHref: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaHref: string;
  heroImage: MediaAsset;
  editorialStoryEyebrow: string;
  editorialStoryHeadline: string;
  editorialStoryBody: string;
  editorialStoryCtaLabel: string;
  editorialStoryCtaHref: string;
  editorialStoryImage: MediaAsset;
  workshopSectionEyebrow: string;
  workshopSectionHeadline: string;
  workshopSectionBody: string;
  communitySectionEyebrow: string;
  communitySectionHeadline: string;
  communitySectionBody: string;
  provenance: ContentProvenance;
}

/** Compact product representation shipped to the client catalog explorer */
export interface CatalogIndexItem {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  categorySlug: string;
  collectionSlugs: string[];
  audience: AudienceType;
  priceMode: PriceMode;
  displayPriceCop: number | null;
  availability: AvailabilityStatus;
  isCustomizable: boolean;
  sizes: string[];
  colors: string[];
  searchTokens: string;
  badge?: string;
  featured: boolean;
  featuredOrder: number;
  publishedAt: string;
  thumbnail: MediaAsset;
  provenance: ContentProvenance;
}

export interface CartItem {
  lineKey: string;
  productId: string;
  productSlug: string;
  productName: string;
  variantId: string;
  sku: string;
  size: string;
  color: string;
  unitPriceCop: number;
  quantity: number;
  availability: AvailabilityStatus;
  imageUrl: string;
  imageAlt: string;
  customizationNote?: string;
}

export interface CartCatalogSnapshotItem {
  productId: string;
  slug: string;
  name: string;
  priceMode: PriceMode;
  variants: {
    id: string;
    sku: string;
    size: string;
    color: string;
    priceCop: number | null;
    availability: AvailabilityStatus;
  }[];
}
