import type { ServiceItem } from '@/domain/types';

export const DEMO_SERVICES: ServiceItem[] = [
  {
    id: 'srv-venta-prendas',
    slug: 'venta-de-prendas-deportivas',
    title: 'Venta de prendas deportivas',
    shortDescription:
      'Dotación de camisetas, esqueletos, pantalonetas y uniformes completos para equipos, parches y torneos locales.',
    description:
      'Suministramos prendas deportivas confeccionadas en telas livianas y transpirables pensadas para el clima de Cartagena. Podemos trabajar sobre referencias base del catálogo o armar paquetes por equipo con tallaje surtido y colores coordinados.',
    status: 'confirmed',
    inquiryType: 'textile',
    useCases: [
      'Equipos de barrio y torneos de microfútbol',
      'Parches de tribuna y agrupaciones de hinchas',
      'Colegios, semilleros y actividades recreativas',
      'Empresas y torneos internos',
    ],
    examples: [
      'Uniformes completos de camiseta y pantaloneta con numeración',
      'Esqueletos de entrenamiento y previa en poliéster microperforado',
      'Camisetas tipo polo o casuales para integración de equipos',
    ],
    image: {
      url: '/images/editorial/taller-textil.jpg',
      alt: 'Ilustración de taller con prendas deportivas en verde y amarillo listas para dotación',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 1,
    provenance: 'demo',
  },
  {
    id: 'srv-asesorias-deportivas',
    slug: 'asesorias-deportivas',
    title: 'Asesorías deportivas',
    shortDescription:
      'Orientación inicial para iniciativas, grupos y actividades deportivas. Cuéntanos tu necesidad para confirmar el alcance.',
    description:
      'Ofrecemos un canal directo de consulta para grupos, equipos aficionados, proyectos barriales o eventos que requieran orientación deportiva. El alcance específico, modalidad y disponibilidad se acuerdan directamente según cada solicitud.',
    status: 'confirmed',
    inquiryType: 'advisory',
    useCases: [
      'Equipos aficionados y torneos barriales',
      'Iniciativas recreativas o comunitarias',
      'Organizadores de jornadas deportivas locales',
    ],
    examples: [
      'Consulta general de acompañamiento para actividades deportivas',
      'Orientación en planificación de dotación y logística de torneo',
    ],
    image: {
      url: '/images/catalog/srv-asesorias.svg',
      alt: 'Ilustración minimalista de pizarra táctica y orientación deportiva',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 2,
    provenance: 'demo',
  },
  {
    id: 'srv-dtf',
    slug: 'dtf',
    title: 'DTF (Direct to Film)',
    shortDescription:
      'Impresión textil a todo color con excelente definición en detalles finos sobre algodón, poliéster y mezclas.',
    description:
      'El estampado en DTF permite trasladar gráficos complejos, escudos propios de equipos aficionados, nombres y numeraciones con colores vivos sobre prendas claras u oscuras. Ideal cuando buscas versatilidad sin sacrificar nitidez.',
    status: 'confirmed',
    inquiryType: 'textile',
    useCases: [
      'Camisetas casuales de algodón y buzos con capota',
      'Gorras, tulas deportivas y canguros personalizados',
      'Tirajes cortos o medianos para parches y eventos',
    ],
    examples: [
      'Gráficos multicolores en pecho o espalda de suéteres casuales',
      'Escudos de equipos aficionados y patrocinadores locales',
      'Marcación de gorras trucker y accesorios textiles',
    ],
    image: {
      url: '/images/catalog/srv-dtf.svg',
      alt: 'Ilustración de proceso textil DTF con gráfico nítido en colores auriverdes',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 3,
    provenance: 'demo',
  },
  {
    id: 'srv-sublimacion',
    slug: 'sublimacion',
    title: 'Sublimación',
    shortDescription:
      'Color integrado directamente en la fibra de telas deportivas de poliéster, sin peso adicional y apto para clima cálido.',
    description:
      'La sublimación transfiere el diseño directamente al tejido de poliéster, manteniendo la transpirabilidad intacta y evitando que el gráfico se cuartee con las lavadas. Es la técnica predilecta para camisetas deportivas, esqueletos, banderas y bufandas livianas.',
    status: 'confirmed',
    inquiryType: 'textile',
    useCases: [
      'Uniformes de fútbol y microfútbol con diseño integral',
      'Esqueletos de tribuna en poliéster microperforado',
      'Banderas de asta, tirantes y bufandas livianas',
    ],
    examples: [
      'Camisetas full-print con trama geométrica y numeración integrada',
      'Banderas personalizadas para parches y frentes de tribuna',
      'Cuellos multipropósito y toallas de microfibra sublimadas',
    ],
    image: {
      url: '/images/catalog/srv-sublimacion.svg',
      alt: 'Ilustración de sublimación integral sobre tela deportiva microperforada',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 4,
    provenance: 'demo',
  },
  {
    id: 'srv-estampado',
    slug: 'estampado',
    title: 'Estampado',
    shortDescription:
      'Personalización gráfica para prendas de algodón y mezclas: serigrafía, vinilo textil y aplicaciones para pedidos de grupo.',
    description:
      'Evaluamos el diseño, la tela y la cantidad de tu proyecto para recomendar la técnica de estampado más adecuada. Buscamos acabados firmes que resistan el uso constante en cancha, tribuna y lavado frecuente.',
    status: 'confirmed',
    inquiryType: 'textile',
    useCases: [
      'Camisetas para eventos, previas y conmemoraciones',
      'Numeración y nombres en vinilo textil',
      'Dotaciones casuales para grupos, colegios y empresas',
    ],
    examples: [
      'Suéteres conmemorativos a una o varias tintas',
      'Dorsales y apellidos en camisetas de equipo',
      'Tulas y bolsas promocionales estampadas',
    ],
    image: {
      url: '/images/catalog/srv-estampado.svg',
      alt: 'Ilustración de estampado textil en taller independiente',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 5,
    provenance: 'demo',
  },
  {
    id: 'srv-corte-y-confeccion',
    slug: 'corte-y-confeccion',
    title: 'Corte y confección',
    shortDescription:
      'Patronaje, corte y armado de prendas deportivas, casacas, banderas y accesorios textiles a medida de tu proyecto.',
    description:
      'Desarrollamos piezas desde el corte y ensamble para pedidos especiales de indumentaria deportiva y textiles de hinchada. Trabajamos tallajes claros, costuras reforzadas y combinaciones de paneles según las especificaciones acordadas.',
    status: 'confirmed',
    inquiryType: 'textile',
    useCases: [
      'Producción de líneas propias para equipos y colectivos',
      'Confección de banderas de gran formato y trapos de frente',
      'Pantalonetas, esqueletos y rompevientos con cortes combinados',
    ],
    examples: [
      'Uniformes con paneles laterales contrastados y cuello rib',
      'Banderas de 1.5 × 1 m o medidas especiales con jareta reforzada',
      'Tulas y accesorios textiles confeccionados por lote',
    ],
    image: {
      url: '/images/catalog/srv-confeccion.svg',
      alt: 'Ilustración de corte y confección con patrón textil y costuras reforzadas',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 6,
    provenance: 'demo',
  },
  {
    id: 'srv-bordado-prospectivo',
    slug: 'bordado',
    title: 'Bordado (en evaluación)',
    shortDescription:
      'Técnica contemplada a futuro; actualmente no se ofrece como servicio confirmado en producción.',
    description:
      'Mantenemos esta ficha desactivada de la oferta confirmada hasta validar capacidad técnica y disponibilidad operativa del taller.',
    status: 'prospective',
    inquiryType: 'textile',
    useCases: [],
    examples: [],
    image: {
      url: '/images/catalog/srv-confeccion.svg',
      alt: 'Ilustración de referencia textil',
      width: 1200,
      height: 900,
      kind: 'illustrative',
      isIllustrative: true,
    },
    order: 7,
    provenance: 'demo',
  },
];
