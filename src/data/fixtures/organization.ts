import type { OrganizationContent, SocialProject } from '@/domain/types';

export const DEMO_ORGANIZATION: OrganizationContent = {
  headline: 'Emprendimiento textil nacido en la tribuna cartagenera.',
  intro:
    'Esta tienda nace como una iniciativa independiente impulsada por integrantes de la comunidad hincha en Cartagena de Indias, con el propósito de producir indumentaria deportiva, artículos de tribuna y trabajos personalizados con identidad propia.',
  enterpriseStory: [
    'El taller textil proyecta integrar equipamiento adquirido mediante financiación adjudicada para fabricar prendas y artículos de hinchada, además de ofrecer servicios de personalización a equipos, colectivos y clientes locales.',
    'Esta página está estructurada para recibir desde el CMS la historia verificada de la organización, sus fotografías reales de taller y las iniciativas comunitarias confirmadas antes del lanzamiento comercial.',
  ],
  cityConnection:
    'Cartagena de Indias marca la estética y la funcionalidad de cada prenda: telas ligeras para el calor húmedo, colores verde y amarillo presentes en la cultura futbolera local y confección pensada para durar.',
  mission: undefined,
  values: [
    {
      title: 'Identidad sin imitaciones',
      description:
        'Diseños propios inspirados en los colores auriverdes y en la cultura futbolera de Cartagena, respetando marcas y emblemas de terceros.',
    },
    {
      title: 'Trato directo y claro',
      description:
        'Atención cercana por WhatsApp para confirmar tallas, disponibilidad real y detalles de personalización sin promesas infladas.',
    },
    {
      title: 'Oficio textil en crecimiento',
      description:
        'Cuidado en telas, acabados y estampados pensados tanto para el día de partido como para el uso diario.',
    },
  ],
  pendingFactsNotice:
    'Contenido institucional en modo vista previa: el nombre definitivo de la organización, año de fundación, fotografías reales del taller y proyectos sociales verificados se publicarán desde Sanity CMS al ser confirmados por el equipo.',
  heroImage: {
    url: '/images/editorial/taller-textil.jpg',
    alt: 'Imagen ilustrativa de taller textil independiente en colores verde y amarillo',
    width: 1200,
    height: 900,
    kind: 'illustrative',
    isIllustrative: true,
  },
  provenance: 'demo',
};

/**
 * Intentionally empty in preview so we never fabricate social initiatives,
 * beneficiaries, partner schools, or donation claims (Section 15).
 */
export const DEMO_SOCIAL_PROJECTS: SocialProject[] = [];
