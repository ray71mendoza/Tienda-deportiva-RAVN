export interface RuntimeEnvConfig {
  siteUrl: string;
  siteEnv: 'preview' | 'production';
  brandName: string;
  city: string;
  whatsappNumber: string | undefined;
  sanityProjectId: string | undefined;
  sanityDataset: string;
  sanityApiVersion: string;
  sanityReadToken: string | undefined;
}

function readEnv(key: string): string | undefined {
  const fromImportMeta =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env as Record<string, string | undefined>)[key]
      : undefined;
  const fromProcess =
    typeof process !== 'undefined' && process.env ? process.env[key] : undefined;
  const raw = fromImportMeta ?? fromProcess;
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Normalizes a WhatsApp phone number to digits-only E.164 (without leading +).
 * Returns undefined when missing or obviously invalid.
 */
export function normalizeWhatsAppNumber(raw?: string): string | undefined {
  if (!raw) return undefined;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return undefined;
  return digits;
}

export function getRuntimeEnvConfig(): RuntimeEnvConfig {
  const rawEnv = readEnv('PUBLIC_SITE_ENV')?.toLowerCase();
  const siteEnv: 'preview' | 'production' =
    rawEnv === 'production' ? 'production' : 'preview';

  return {
    siteUrl: (
      readEnv('PUBLIC_SITE_URL') ?? 'https://preview.tienda-auriverde.example'
    ).replace(/\/+$/, ''),
    siteEnv,
    brandName: readEnv('PUBLIC_BRAND_NAME') ?? 'Tienda Auriverde',
    city: readEnv('PUBLIC_CITY') ?? 'Cartagena de Indias, Colombia',
    whatsappNumber: normalizeWhatsAppNumber(readEnv('PUBLIC_WHATSAPP_NUMBER')),
    sanityProjectId: readEnv('PUBLIC_SANITY_PROJECT_ID'),
    sanityDataset: readEnv('PUBLIC_SANITY_DATASET') ?? 'production',
    sanityApiVersion: readEnv('PUBLIC_SANITY_API_VERSION') ?? '2025-02-01',
    sanityReadToken: readEnv('SANITY_READ_TOKEN'),
  };
}

export const PRIMARY_NAV = [
  { label: 'Inicio', href: '/' },
  { label: 'Tienda', href: '/tienda' },
  { label: 'Taller y personalizados', href: '/taller' },
  { label: 'La barra y labor social', href: '/la-barra' },
  { label: 'Contacto', href: '/contacto' },
] as const;

export interface ShopNavCollectionLink {
  label: string;
  href: string;
  description: string;
  isWorkshopLink?: boolean;
}

export const SHOP_NAV_COLLECTIONS: readonly ShopNavCollectionLink[] = [
  {
    label: 'Tienda de la Barra',
    href: '/colecciones/tienda-de-la-barra',
    description: 'Indumentaria de tribuna, gorras, pilusos y banderas.',
  },
  {
    label: 'Zona Auriverde',
    href: '/colecciones/zona-auriverde',
    description: 'Camisetas retro, líneas de ciudad, infantil y mascotas.',
  },
  {
    label: 'Accesorios y stickers',
    href: '/colecciones/accesorios-y-stickers',
    description: 'Stickers, llaveros textiles, tulas, canguros y manillas.',
  },
  {
    label: 'Personalizados y taller',
    href: '/taller',
    description: 'DTF, sublimación, estampado, confección y cotizaciones.',
    isWorkshopLink: true,
  },
];
