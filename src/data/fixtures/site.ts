import type {
  HomePageContent,
  SiteSettings,
} from '@/domain/types';
import { getRuntimeEnvConfig } from '@/lib/config';

export function getDemoSiteSettings(): SiteSettings {
  const env = getRuntimeEnvConfig();
  return {
    brandName: env.brandName,
    isProvisionalBrand: true,
    supporterOrgName: undefined,
    tagline: 'Los colores se llevan puestos.',
    city: env.city,
    whatsappNumber: env.whatsappNumber,
    businessEmail: undefined,
    address: undefined,
    hours: undefined,
    deliverySummary:
      'Coordinamos entregas en Cartagena de Indias y envíos nacionales directamente por WhatsApp al confirmar tu solicitud.',
    socialLinks: {},
    announcement: {
      enabled: false,
      text: '',
    },
    seoDefaultTitle: `${env.brandName} — Indumentaria y taller textil en Cartagena`,
    seoDefaultDescription:
      'Indumentaria futbolera, accesorios de tribuna y taller de personalización textil en Cartagena de Indias. Solicita tu pedido o cotización por WhatsApp.',
    siteUrl: env.siteUrl,
    environment: env.siteEnv,
    contentSource: 'fixtures',
  };
}

export const DEMO_HOME_PAGE: HomePageContent = {
  heroEyebrow: 'Cartagena de Indias · Indumentaria y taller textil',
  heroHeadline: 'Los colores se llevan puestos.',
  heroSubtitle:
    'Prendas pensadas para el calor de la tribuna, la previa en el barrio y la calle cartagenera. Arma tu lista de pedido y coordina por WhatsApp sin vueltas.',
  heroPrimaryCtaLabel: 'Explorar la tienda',
  heroPrimaryCtaHref: '/tienda',
  heroSecondaryCtaLabel: 'Personalizar con el taller',
  heroSecondaryCtaHref: '/taller',
  heroImage: {
    url: '/images/editorial/hero-tribuna.jpg',
    alt: 'Composición editorial ilustrativa en colores verde estadio, amarillo auriverde y carbón inspirada en el clima costero de Cartagena',
    width: 1600,
    height: 900,
    kind: 'campaign',
    isIllustrative: true,
  },
  editorialStoryEyebrow: 'Colección de tribuna · Clima Caribe',
  editorialStoryHeadline: 'De la tribuna para la calle.',
  editorialStoryBody:
    'Telas livianas, microperforadas y cortes frescos pensados para aguantar el sol cartagenero, la previa con el parche y los noventa minutos de aliento. Desde esqueletos sublimados hasta pilusos reversibles y banderas hechas bajo pedido.',
  editorialStoryCtaLabel: 'Ver Tienda de la Barra',
  editorialStoryCtaHref: '/colecciones/tienda-de-la-barra',
  editorialStoryImage: {
    url: '/images/editorial/editorial-clima-caribe.jpg',
    alt: 'Textiles deportivos ilustrativos en verde y amarillo sobre gradería soleada',
    width: 1600,
    height: 900,
    kind: 'campaign',
    isIllustrative: true,
  },
  workshopSectionEyebrow: 'Taller textil y personalización',
  workshopSectionHeadline: 'Tu parche. Tus colores. Tu diseño.',
  workshopSectionBody:
    'Acompañamos equipos de barrio, microfútbol, parches de tribuna, colegios, empresas y eventos con seis líneas de servicio: venta de prendas deportivas, asesorías deportivas, DTF, sublimación, estampado y corte y confección.',
  communitySectionEyebrow: 'La barra y labor social',
  communitySectionHeadline: 'Emprendimiento de hinchada con raíces en Cartagena.',
  communitySectionBody:
    'Este espacio reunirá la historia verificada de la organización, el proyecto textil y las iniciativas comunitarias a medida que sean aprobadas para publicación.',
  provenance: 'demo',
};
