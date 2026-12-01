import type { Product } from '@/domain/types';

function makeImg(file: string, alt: string) {
  return {
    url: `/images/catalog/${file}`,
    alt,
    width: 800,
    height: 1000,
    kind: 'illustrative' as const,
    isIllustrative: true,
  };
}

/**
 * 30 demonstrative Cartagena supporter merchandise products.
 * Every record is tagged provenance: 'demo' and blocked in production builds.
 * Prices and availability are explicitly illustrative for preview evaluation.
 */
export const DEMO_PRODUCTS: Product[] = [
  // 1. Shirt with asymmetric valid variant combinations (Verde: M, L, XL; Negro: S, M; XL soldOut)
  {
    id: 'prod-cam-tribuna-01',
    slug: 'camiseta-futbolera-tribuna-caribe',
    name: 'Camiseta futbolera Tribuna Caribe',
    shortDescription:
      'Poliéster microperforado liviano de secado rápido en clave verde estadio y amarillo auriverde.',
    description:
      'Diseñada para aguantar los noventa minutos bajo el calor cartagenero. Confeccionada en tejido deportivo microperforado con cuello en rib reforzado y franjas geométricas sublimadas directamente en la fibra para que no pierda color con las lavadas.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 78000,
    availability: 'available',
    isCustomizable: true,
    customizationNote: 'Disponible para agregar nombre o número por taller (se cotiza aparte).',
    searchSynonyms: ['sueter', 'suéter', 'camiseta', 'jersey', 'casaca', 'futbolera'],
    badge: 'Destacada',
    featured: true,
    featuredOrder: 1,
    publishedAt: '2026-11-28',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-jersey-auriverde.svg', 'Ilustración de camiseta futbolera Tribuna Caribe en verde estadio y amarillo'),
      makeImg('prod-jersey-negro.svg', 'Ilustración de camiseta futbolera Tribuna Caribe en negro carbón con vivos amarillos'),
    ],
    specifications: {
      material: '100% poliéster microperforado transpirable',
      fit: 'Corte deportivo regular',
      care: 'Lavar a mano o en ciclo suave con agua fría; no planchar sobre estampados.',
      productionMode: 'Lote ilustrativo de catálogo',
    },
    variants: [
      { id: 'v-trib-vd-m', sku: 'TA-TC-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-trib-vd-l', sku: 'TA-TC-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-trib-vd-xl', sku: 'TA-TC-VD-XL', size: 'XL', color: 'Verde Estadio', colorHex: '#125C36', availability: 'soldOut' },
      { id: 'v-trib-ng-s', sku: 'TA-TC-NG-S', size: 'S', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-trib-ng-m', sku: 'TA-TC-NG-M', size: 'M', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 2. Sleeveless / esqueleto (microperforated sublimated)
  {
    id: 'prod-esq-previa-02',
    slug: 'esqueleto-microperforado-la-previa',
    name: 'Esqueleto microperforado La Previa',
    shortDescription:
      'Musculosa deportiva sin mangas pensada para el calor húmedo de Cartagena y el aliento en gradería.',
    description:
      'Corte holgado en sisas y tejido liviano de alta ventilación. Sublimado integral con detalles auriverdes discretos para llevar a la tribuna, la cancha del barrio o la caminata diaria.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 58000,
    availability: 'available',
    isCustomizable: true,
    customizationNote: 'Se puede producir en lote con diseño de parche desde el taller.',
    searchSynonyms: ['esqueleto', 'musculosa', 'sin mangas', 'camisilla', 'sueter sin mangas'],
    badge: 'Clima Caribe',
    featured: true,
    featuredOrder: 2,
    publishedAt: '2026-11-26',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-esqueleto-auriverde.svg', 'Ilustración de esqueleto microperforado La Previa en verde y amarillo'),
      makeImg('prod-esqueleto-amarillo.svg', 'Ilustración de esqueleto microperforado en amarillo auriverde'),
    ],
    specifications: {
      material: 'Poliéster microperforado 145 g/m²',
      fit: 'Regular fresco',
      care: 'Lavado suave con agua fría; secado rápido a la sombra.',
      productionMode: 'Lote ilustrativo de catálogo',
    },
    variants: [
      { id: 'v-esq-vd-s', sku: 'TA-ESQ-VD-S', size: 'S', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-esq-vd-m', sku: 'TA-ESQ-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-esq-vd-l', sku: 'TA-ESQ-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-esq-vd-xl', sku: 'TA-ESQ-VD-XL', size: 'XL', color: 'Verde Estadio', colorHex: '#125C36', availability: 'soldOut' },
      { id: 'v-esq-am-m', sku: 'TA-ESQ-AM-M', size: 'M', color: 'Amarillo Auriverde', colorHex: '#F2CD24', availability: 'available' },
      { id: 'v-esq-am-l', sku: 'TA-ESQ-AM-L', size: 'L', color: 'Amarillo Auriverde', colorHex: '#F2CD24', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 3. Retro-inspired commemorative shirt
  {
    id: 'prod-cam-retro-03',
    slug: 'camiseta-retro-heroica-cuello-v',
    name: 'Camiseta retro Heroica cuello en V',
    shortDescription:
      'Homenaje estético a las siluetas clásicas de los años noventa con franjas sobrias y cuello tejido.',
    description:
      'Inspirada en la estética clásica del fútbol colombiano, con cuello en V contrastado y tela suave de tacto algodonoso. Diseño independiente de la tienda sin emblemas de terceros.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 89000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['retro', 'vintage', 'sueter retro', 'suéter', 'camiseta clasica', 'clásica'],
    badge: 'Línea Retro',
    featured: true,
    featuredOrder: 3,
    publishedAt: '2026-11-25',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-retro-heroica.svg', 'Ilustración de camiseta retro Heroica con franjas clásicas verde y amarillo'),
    ],
    specifications: {
      material: 'Polialgodón deportivo suave',
      fit: 'Corte clásico ligeramente holgado',
      care: 'Lavar al revés con agua fría; no usar blanqueador.',
      productionMode: 'Lote ilustrativo de catálogo',
    },
    variants: [
      { id: 'v-ret-s', sku: 'TA-RET-S', size: 'S', color: 'Amarillo y Verde', colorHex: '#F2CD24', availability: 'available' },
      { id: 'v-ret-m', sku: 'TA-RET-M', size: 'M', color: 'Amarillo y Verde', colorHex: '#F2CD24', availability: 'available' },
      { id: 'v-ret-l', sku: 'TA-RET-L', size: 'L', color: 'Amarillo y Verde', colorHex: '#F2CD24', availability: 'available' },
      { id: 'v-ret-xl', sku: 'TA-RET-XL', size: 'XL', color: 'Amarillo y Verde', colorHex: '#F2CD24', availability: 'madeToOrder', leadTimeNote: 'Tiempo de elaboración a confirmar por WhatsApp' },
    ],
    provenance: 'demo',
  },

  // 4. Reversible bucket hat / piluso (Required test case)
  {
    id: 'prod-piluso-04',
    slug: 'piluso-reversible-auriverde',
    name: 'Piluso reversible Auriverde',
    shortDescription:
      'Sombrero bucket doble faz: una cara en verde estadio sobrio y reverso en negro carbón con cinta amarilla.',
    description:
      'Pensado para el sol de mediodía en Cartagena y las tardes de tribuna. Ligero, plegable para guardar en el canguro y confeccionado con costuras firmes en ala media.',
    categorySlug: 'gorras-y-pilusos',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 42000,
    availability: 'available',
    isCustomizable: true,
    customizationNote: 'Opción de marcación DTF para pedidos de parche.',
    searchSynonyms: ['piluso', 'bucket hat', 'sombrero', 'gorro pescador', 'reversible'],
    badge: 'Reversible',
    featured: true,
    featuredOrder: 4,
    publishedAt: '2026-11-24',
    images: [
      makeImg('prod-piluso-reversible.svg', 'Ilustración de piluso reversible en verde estadio y negro carbón'),
    ],
    specifications: {
      material: 'Dril liviano de algodón / poliéster',
      fit: 'Circunferencia estándar adulto (58 cm aprox.)',
      care: 'Lavar a mano suavemente y secar a la sombra.',
    },
    variants: [
      { id: 'v-pil-vdng-u', sku: 'TA-PIL-VN-U', size: 'Única', color: 'Verde / Negro', colorHex: '#125C36', availability: 'available' },
      { id: 'v-pil-amng-u', sku: 'TA-PIL-AN-U', size: 'Única', color: 'Amarillo / Negro', colorHex: '#F2CD24', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 5. Casual Oversized T-shirt ("suéter" local terminology)
  {
    id: 'prod-sueter-over-05',
    slug: 'sueter-oversize-barrio-y-tribuna',
    name: 'Suéter casual oversize Barrio y Tribuna',
    shortDescription:
      'Camiseta casual de algodón peinado en silueta oversize con gráfico tipográfico en espalda.',
    description:
      'Corte urbano de hombro caído confeccionado en algodón fresco de gramaje medio. Ideal para la calle, la previa y el día a día llevando la paleta auriverde con sobriedad.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['zona-auriverde', 'tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 68000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['sueter', 'suéter', 'camiseta', 't-shirt', 'oversize', 'urbana'],
    badge: 'Nuevo',
    featured: true,
    featuredOrder: 5,
    publishedAt: '2026-11-23',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-sueter-oversize.svg', 'Ilustración de suéter casual oversize en negro carbón y off-white'),
    ],
    specifications: {
      material: 'Algodón peinado 200 g/m²',
      fit: 'Oversize (hombro caído)',
      care: 'Lavar al revés; no usar secadora caliente.',
    },
    variants: [
      { id: 'v-sov-ng-s', sku: 'TA-SOV-NG-S', size: 'S', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sov-ng-m', sku: 'TA-SOV-NG-M', size: 'M', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sov-ng-l', sku: 'TA-SOV-NG-L', size: 'L', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sov-cr-m', sku: 'TA-SOV-CR-M', size: 'M', color: 'Crudo Arena', colorHex: '#EAE6D8', availability: 'available' },
      { id: 'v-sov-cr-l', sku: 'TA-SOV-CR-L', size: 'L', color: 'Crudo Arena', colorHex: '#EAE6D8', availability: 'soldOut' },
    ],
    provenance: 'demo',
  },

  // 6. Made-to-order pole flag with dimension-based variant prices ("from" mode — Required test case)
  {
    id: 'prod-bandera-asta-06',
    slug: 'bandera-de-asta-auriverde',
    name: 'Bandera de asta Auriverde (bajo pedido)',
    shortDescription:
      'Bandera sublimada de alta caída con jareta reforzada para palo o asta. Varias medidas en metros.',
    description:
      'Confeccionada bajo pedido en tela poliéster liviana de gran vuelo, con costura perimetral reforzada y jareta lateral. El precio varía según la dimensión seleccionada.',
    categorySlug: 'banderas-y-textiles',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'hinchada',
    priceMode: 'from',
    basePriceCop: 45000,
    availability: 'madeToOrder',
    leadTimeNote: 'Elaboración bajo pedido; confirmamos fecha estimada por WhatsApp según agenda del taller.',
    isCustomizable: true,
    customizationNote: 'Podemos incluir el nombre de tu parche o barrio en la sublimación.',
    searchSynonyms: ['bandera', 'trapo', 'bandera de palo', 'asta', 'tribuna'],
    badge: 'Bajo pedido',
    featured: true,
    featuredOrder: 6,
    publishedAt: '2026-11-22',
    images: [
      makeImg('prod-bandera-asta.svg', 'Ilustración de bandera de asta con franjas verde estadio y amarillo auriverde'),
    ],
    specifications: {
      material: 'Poliéster liviano sublimado de alta resistencia',
      dimensions: '1 × 1 m · 1,5 × 1 m · 2 × 1,5 m',
      productionMode: 'Confección y sublimación bajo pedido',
    },
    variants: [
      { id: 'v-ban-1x1', sku: 'TA-BAN-100', size: '1 × 1 m', color: 'Franjas Auriverdes', colorHex: '#125C36', priceCop: 45000, availability: 'madeToOrder' },
      { id: 'v-ban-15x1', sku: 'TA-BAN-150', size: '1,5 × 1 m', color: 'Franjas Auriverdes', colorHex: '#125C36', priceCop: 62000, availability: 'madeToOrder' },
      { id: 'v-ban-2x15', sku: 'TA-BAN-200', size: '2 × 1,5 m', color: 'Franjas Auriverdes', colorHex: '#125C36', priceCop: 92000, availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 7. Quote-only fence / front banner (Required test case)
  {
    id: 'prod-trapo-frente-07',
    slug: 'trapo-de-frente-personalizado',
    name: 'Trapo o bandera de frente para parche',
    shortDescription:
      'Bandera horizontal de gran formato confeccionada y sublimada o estampada a medida para tu agrupación.',
    description:
      'Proyecto textil hecho a la medida exacta de la baranda o frente que necesite tu parche. Incluye refuerzos perimetrales y ojaletes o tiras de amarre según solicitud. No tiene precio fijo: se cotiza según largo, alto y arte.',
    categorySlug: 'banderas-y-textiles',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'hinchada',
    priceMode: 'quote',
    basePriceCop: null,
    availability: 'madeToOrder',
    leadTimeNote: 'Se cotiza y programa directamente con el taller según medidas y diseño.',
    isCustomizable: true,
    customizationNote: '100% personalizable en medidas, tipografía y paleta de colores.',
    searchSynonyms: ['trapo', 'frente', 'bandera grande', 'baranda', 'telon', 'cotizar'],
    badge: 'Bajo cotización',
    featured: true,
    featuredOrder: 7,
    publishedAt: '2026-11-21',
    images: [
      makeImg('prod-trapo-frente.svg', 'Ilustración de trapo de frente horizontal en verde estadio y amarillo'),
    ],
    specifications: {
      material: 'Poliéster de alto gramaje o tela impermeable según formato',
      dimensions: 'A medida del proyecto (metros)',
      productionMode: 'Fabricación especial bajo cotización',
    },
    variants: [
      { id: 'v-trapo-medida', sku: 'TA-TRAPO-CUSTOM', size: 'A medida', color: 'Diseño personalizado', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 8. Trucker cap (Required test case)
  {
    id: 'prod-gorra-trucker-08',
    slug: 'gorra-trucker-malla-tribuna',
    name: 'Gorra trucker Malla Tribuna',
    shortDescription:
      'Panel frontal estructurado y malla trasera fresca para el clima costero, con broche ajustable.',
    description:
      'Ideal para las tardes de sol en el estadio o la ciudad. Frente firme con aplicación gráfica en tonos auriverdes y malla trasera ventilada.',
    categorySlug: 'gorras-y-pilusos',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 38000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['gorra', 'trucker', 'cachucha', 'visera', 'malla'],
    featured: true,
    featuredOrder: 8,
    publishedAt: '2026-11-20',
    images: [
      makeImg('prod-gorra-trucker.svg', 'Ilustración de gorra trucker en verde estadio con malla negra'),
    ],
    specifications: {
      material: 'Frente en poliéster acolchado y malla trasera transpirable',
      fit: 'Ajustable con broche trasero',
      care: 'Limpiar con paño húmedo; no meter a lavadora.',
    },
    variants: [
      { id: 'v-trk-vd-u', sku: 'TA-TRK-VD-U', size: 'Ajustable', color: 'Verde / Negro', colorHex: '#125C36', availability: 'available' },
      { id: 'v-trk-ng-u', sku: 'TA-TRK-NG-U', size: 'Ajustable', color: 'Negro / Amarillo', colorHex: '#111511', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 9. Completely sold-out item (Required test case)
  {
    id: 'prod-edicion-agotada-09',
    slug: 'camiseta-edicion-noche-de-tribuna',
    name: 'Camiseta edición Noche de Tribuna',
    shortDescription:
      'Edición especial en negro carbón con tramas geométricas verde esmeralda y dorado. Lote temporalmente agotado.',
    description:
      'Tiraje limitado en tela deportiva jacquard con detalles reflectivos discretos en manga y cuello. Actualmente sin unidades disponibles; puedes escribirnos por WhatsApp si deseas consultar una próxima reposición.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 95000,
    availability: 'soldOut',
    isCustomizable: false,
    searchSynonyms: ['camiseta negra', 'edicion especial', 'edición', 'sueter negro', 'agotada'],
    badge: 'Agotada',
    featured: false,
    publishedAt: '2026-10-15',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-jersey-negro.svg', 'Ilustración de camiseta edición Noche de Tribuna en negro y dorado'),
    ],
    specifications: {
      material: 'Poliéster jacquard deportivo',
      fit: 'Atlético regular',
      care: 'Lavado suave en agua fría.',
    },
    variants: [
      { id: 'v-noc-s', sku: 'TA-NOC-S', size: 'S', color: 'Negro / Dorado', colorHex: '#111511', availability: 'soldOut' },
      { id: 'v-noc-m', sku: 'TA-NOC-M', size: 'M', color: 'Negro / Dorado', colorHex: '#111511', availability: 'soldOut' },
      { id: 'v-noc-l', sku: 'TA-NOC-L', size: 'L', color: 'Negro / Dorado', colorHex: '#111511', availability: 'soldOut' },
    ],
    provenance: 'demo',
  },

  // 10. Single-option accessory: Textile keyring (Required test case)
  {
    id: 'prod-llavero-10',
    slug: 'llavero-textil-auriverde',
    name: 'Llavero textil cinta Auriverde',
    shortDescription:
      'Cinta tejida resistente con argolla metálica en acabado negro mate. Opción única lista para agregar.',
    description:
      'Accesorio práctico para llaves, maleta deportiva o cremallera de canguro. Cinta sublimada doble cara con herraje metálico firme.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 14000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['llavero', 'cinta', 'lanyard corto', 'accesorio', 'regalo'],
    featured: false,
    publishedAt: '2026-11-19',
    images: [
      makeImg('prod-llavero-textil.svg', 'Ilustración de llavero textil cinta verde y amarilla con argolla negra'),
    ],
    specifications: {
      material: 'Cinta poliéster alta densidad y argolla metálica',
      dimensions: '14 × 2,5 cm aprox.',
    },
    variants: [
      { id: 'v-llav-unico', sku: 'TA-LLAV-01', size: 'Única', color: 'Auriverde', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 11. Single-option Sticker pack (Required test case)
  {
    id: 'prod-stickers-11',
    slug: 'pack-stickers-troquelados-cartagena',
    name: 'Pack de stickers troquelados (8 unidades)',
    shortDescription:
      'Ocho calcomanías en vinilo laminado resistente al sol y salpicaduras, con motivos futboleros y de ciudad.',
    description:
      'Vinilo adhesivo troquelado con laminado mate protector para termos, portátiles, cascos o cuadernos. Gráfica original inspirada en la tribuna y Cartagena.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 16000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['stickers', 'calcomanias', 'calcomanías', 'pegatinas', 'vinilo'],
    badge: 'Pack × 8',
    featured: false,
    publishedAt: '2026-11-18',
    images: [
      makeImg('prod-sticker-pack.svg', 'Ilustración de paquete de stickers troquelados en paleta verde, amarillo y carbón'),
    ],
    specifications: {
      material: 'Vinilo adhesivo laminado resistente al agua',
      dimensions: 'Entre 6 y 9 cm por pieza',
    },
    variants: [
      { id: 'v-stk-pack1', sku: 'TA-STK-P8', size: 'Pack × 8', color: 'Surtido Auriverde', colorHex: '#F2CD24', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 12. Children's shirt-and-shorts set (Required test case)
  {
    id: 'prod-infantil-12',
    slug: 'conjunto-infantil-cantera-caribe',
    name: 'Conjunto infantil Cantera Caribe',
    shortDescription:
      'Camiseta y pantaloneta livianas para niños en tela deportiva fresca de fácil lavado.',
    description:
      'Conjunto de dos piezas pensado para que los más pequeños acompañen al estadio o jueguen en el parque con total comodidad. Pretina elástica suave y tela fresca.',
    categorySlug: 'infantil-y-mascotas',
    collectionSlugs: ['zona-auriverde'],
    audience: 'infantil',
    priceMode: 'fixed',
    basePriceCop: 72000,
    availability: 'available',
    isCustomizable: true,
    customizationNote: 'Opcional marcar nombre y número infantil por taller.',
    searchSynonyms: ['niños', 'ninos', 'infantil', 'conjunto', 'uniforme niño', 'kids'],
    badge: 'Infantil',
    featured: false,
    publishedAt: '2026-11-17',
    sizeGuideSlug: 'infantil',
    images: [
      makeImg('prod-conjunto-infantil.svg', 'Ilustración de conjunto infantil de camiseta y pantaloneta en verde y amarillo'),
    ],
    specifications: {
      material: 'Poliéster deportivo liviano suave al tacto',
      fit: 'Infantil regular con elástico cómodo',
      care: 'Lavado suave con agua fría.',
    },
    variants: [
      { id: 'v-inf-4', sku: 'TA-INF-04', size: '4', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
      { id: 'v-inf-6', sku: 'TA-INF-06', size: '6', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
      { id: 'v-inf-8', sku: 'TA-INF-08', size: '8', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
      { id: 'v-inf-10', sku: 'TA-INF-10', size: '10', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
      { id: 'v-inf-12', sku: 'TA-INF-12', size: '12', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 13. Pet bandana (Required test case)
  {
    id: 'prod-panoleta-mascota-13',
    slug: 'panoleta-mascota-auriverde',
    name: 'Pañoleta para mascota Auriverde',
    shortDescription:
      'Bandana triangular liviana con canal para deslizar por el collar de tu perro.',
    description:
      'Para que tu mascota también luzca los colores en el paseo o viendo el partido en casa. Confeccionada en tela fresca lavable y bordes rematados.',
    categorySlug: 'infantil-y-mascotas',
    collectionSlugs: ['zona-auriverde', 'accesorios-y-stickers'],
    audience: 'mascotas',
    priceMode: 'from',
    basePriceCop: 22000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['mascota', 'perro', 'pañoleta', 'panoleta', 'bandana perro', 'pet'],
    badge: 'Mascotas',
    featured: false,
    publishedAt: '2026-11-16',
    sizeGuideSlug: 'mascotas',
    images: [
      makeImg('prod-panoleta-mascota.svg', 'Ilustración de pañoleta para mascota en verde estadio y amarillo'),
    ],
    specifications: {
      material: 'Tela poliéster-algodón liviana',
      care: 'Lavar a mano o en ciclo suave.',
    },
    variants: [
      { id: 'v-pm-s', sku: 'TA-PM-S', size: 'S', color: 'Verde / Amarillo', colorHex: '#125C36', priceCop: 22000, availability: 'available' },
      { id: 'v-pm-m', sku: 'TA-PM-M', size: 'M', color: 'Verde / Amarillo', colorHex: '#125C36', priceCop: 25000, availability: 'available' },
      { id: 'v-pm-l', sku: 'TA-PM-L', size: 'L', color: 'Verde / Amarillo', colorHex: '#125C36', priceCop: 28000, availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 14. Pet shirt
  {
    id: 'prod-camiseta-mascota-14',
    slug: 'camiseta-mascota-aliento',
    name: 'Camiseta para mascota Aliento',
    shortDescription:
      'Prenda deportiva liviana y fresca para perros pequeños, medianos y grandes.',
    description:
      'Tejido deportivo microperforado para no acalorar a tu mascota en clima cálido. Corte anatómico sin costuras incómodas.',
    categorySlug: 'infantil-y-mascotas',
    collectionSlugs: ['zona-auriverde'],
    audience: 'mascotas',
    priceMode: 'from',
    basePriceCop: 32000,
    availability: 'madeToOrder',
    leadTimeNote: 'Se confecciona bajo pedido según talla de tu mascota.',
    isCustomizable: true,
    searchSynonyms: ['camiseta perro', 'mascota', 'ropa perro', 'pet'],
    featured: false,
    publishedAt: '2026-11-15',
    sizeGuideSlug: 'mascotas',
    images: [
      makeImg('prod-camiseta-mascota.svg', 'Ilustración de camiseta deportiva para mascota en verde y amarillo'),
    ],
    specifications: {
      material: 'Poliéster microperforado liviano',
      care: 'Lavado suave en agua fría.',
    },
    variants: [
      { id: 'v-cm-s', sku: 'TA-CM-S', size: 'S', color: 'Auriverde', colorHex: '#125C36', priceCop: 32000, availability: 'madeToOrder' },
      { id: 'v-cm-m', sku: 'TA-CM-M', size: 'M', color: 'Auriverde', colorHex: '#125C36', priceCop: 36000, availability: 'madeToOrder' },
      { id: 'v-cm-l', sku: 'TA-CM-L', size: 'L', color: 'Auriverde', colorHex: '#125C36', priceCop: 40000, availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 15. Casual regular T-shirt (Cartagena-inspired)
  {
    id: 'prod-sueter-muralla-15',
    slug: 'sueter-casual-cartagena-auriverde',
    name: 'Suéter casual Cartagena Auriverde',
    shortDescription:
      'Camiseta de corte regular en algodón suave inspirada en la geometría de la ciudad y los colores de la hinchada.',
    description:
      'Básico diario en algodón fresco de 180 g/m² con estampado frontal limpio y etiqueta interna tejida. Combina fácilmente con bermudas o jean.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 56000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['sueter', 'suéter', 'camiseta', 'cartagena', 'casual', 'algodon'],
    featured: false,
    publishedAt: '2026-11-14',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-sueter-ciudad.svg', 'Ilustración de suéter casual Cartagena Auriverde en blanco arena y verde'),
    ],
    specifications: {
      material: '100% algodón peinado 180 g/m²',
      fit: 'Regular',
      care: 'Lavar con colores similares en agua fría.',
    },
    variants: [
      { id: 'v-ciu-bl-s', sku: 'TA-CIU-BL-S', size: 'S', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-ciu-bl-m', sku: 'TA-CIU-BL-M', size: 'M', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-ciu-bl-l', sku: 'TA-CIU-BL-L', size: 'L', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-ciu-vd-m', sku: 'TA-CIU-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-ciu-vd-l', sku: 'TA-CIU-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 16. Alternate fan shirt
  {
    id: 'prod-cam-alterna-16',
    slug: 'camiseta-alterna-brisa-caribe',
    name: 'Camiseta alterna Brisa Caribe',
    shortDescription:
      'Versión alterna en blanco arena con paneles laterales verde estadio y acentos amarillos.',
    description:
      'Pensada para reflejar el sol en tardes despejadas. Malla respirable en costados y tejido principal ultraliviano.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 76000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['camiseta blanca', 'alterna', 'visitante', 'sueter deportivo', 'jersey'],
    featured: false,
    publishedAt: '2026-11-13',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-jersey-alterno.svg', 'Ilustración de camiseta deportiva alterna en blanco arena con detalles verdes y amarillos'),
    ],
    specifications: {
      material: 'Poliéster deportivo liviano con paneles laterales microperforados',
      fit: 'Deportivo regular',
    },
    variants: [
      { id: 'v-alt-s', sku: 'TA-ALT-S', size: 'S', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-alt-m', sku: 'TA-ALT-M', size: 'M', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-alt-l', sku: 'TA-ALT-L', size: 'L', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
      { id: 'v-alt-xl', sku: 'TA-ALT-XL', size: 'XL', color: 'Blanco Arena', colorHex: '#F7F6F0', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 17. Polo shirt
  {
    id: 'prod-polo-17',
    slug: 'camiseta-polo-concentracion',
    name: 'Camiseta polo Concentración',
    shortDescription:
      'Polo piqué fresco con cuello tejido y líneas sobrias en puños para llevar los colores con estilo casual.',
    description:
      'Confeccionada en tejido piqué transpirable con pechera de dos botones y vivos discretos en amarillo auriverde.',
    categorySlug: 'camisetas-y-esqueletos',
    collectionSlugs: ['zona-auriverde', 'tienda-de-la-barra'],
    audience: 'adulto',
    priceMode: 'fixed',
    basePriceCop: 74000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['polo', 'camibuso cuello', 'camiseta polo', 'sueter polo'],
    featured: false,
    publishedAt: '2026-11-12',
    sizeGuideSlug: 'camisetas-adulto',
    images: [
      makeImg('prod-polo-estadio.svg', 'Ilustración de camiseta polo verde estadio con cuello tejido y vivos amarillos'),
    ],
    specifications: {
      material: 'Piqué algodón-poliéster transpirable',
      fit: 'Regular',
    },
    variants: [
      { id: 'v-pol-vd-m', sku: 'TA-POL-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-pol-vd-l', sku: 'TA-POL-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-pol-ng-m', sku: 'TA-POL-NG-M', size: 'M', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-pol-ng-xl', sku: 'TA-POL-NG-XL', size: 'XL', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 18. Sports shorts
  {
    id: 'prod-pantaloneta-18',
    slug: 'pantaloneta-deportiva-estadio',
    name: 'Pantaloneta deportiva Estadio',
    shortDescription:
      'Pantaloneta ultraliviana con bolsillos laterales y cordón interno para cancha, entrenamiento o previa.',
    description:
      'Tela deportiva de secado rápido que no pesa con la humedad. Incluye bolsillos funcionales con fondo en malla para llevar llaves o celular ligero.',
    categorySlug: 'pantalonetas-y-bermudas',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 52000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['pantaloneta', 'short', 'shorts', 'bermuda deportiva', 'pantaloneta futbol'],
    featured: false,
    publishedAt: '2026-11-11',
    images: [
      makeImg('prod-shorts-estadio.svg', 'Ilustración de pantaloneta deportiva negra con franja lateral verde y amarilla'),
    ],
    specifications: {
      material: 'Microfibra deportiva liviana de secado rápido',
      fit: 'Arriba de la rodilla, cintura elástica con cordón',
    },
    variants: [
      { id: 'v-sho-ng-s', sku: 'TA-SHO-NG-S', size: 'S', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sho-ng-m', sku: 'TA-SHO-NG-M', size: 'M', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sho-ng-l', sku: 'TA-SHO-NG-L', size: 'L', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-sho-vd-m', sku: 'TA-SHO-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
      { id: 'v-sho-vd-l', sku: 'TA-SHO-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 19. Casual / Cargo shorts
  {
    id: 'prod-bermuda-cargo-19',
    slug: 'bermuda-cargo-urbana-viaje',
    name: 'Bermuda cargo urbana Viaje',
    shortDescription:
      'Bermuda casual liviana en antifluido respirable con bolsillos laterales con tapa para llevar lo esencial.',
    description:
      'Diseñada para desplazamientos, días de partido fuera de casa y uso diario en clima cálido. Bolsillos cargo amplios y pretina semielástica.',
    categorySlug: 'pantalonetas-y-bermudas',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'adulto',
    priceMode: 'fixed',
    basePriceCop: 79000,
    availability: 'madeToOrder',
    leadTimeNote: 'Confección bajo pedido según talla confirmada por WhatsApp.',
    isCustomizable: false,
    searchSynonyms: ['bermuda', 'cargo', 'short cargo', 'pantaloneta bolsillos'],
    featured: false,
    publishedAt: '2026-11-10',
    images: [
      makeImg('prod-bermuda-cargo.svg', 'Ilustración de bermuda cargo en carbón oscuro con costura contrastada'),
    ],
    specifications: {
      material: 'Tela liviana ripstop / antifluido respirable',
      fit: 'Relajado con bolsillos laterales',
    },
    variants: [
      { id: 'v-car-30', sku: 'TA-CAR-30', size: '30', color: 'Negro Carbón', colorHex: '#111511', availability: 'madeToOrder' },
      { id: 'v-car-32', sku: 'TA-CAR-32', size: '32', color: 'Negro Carbón', colorHex: '#111511', availability: 'madeToOrder' },
      { id: 'v-car-34', sku: 'TA-CAR-34', size: '34', color: 'Negro Carbón', colorHex: '#111511', availability: 'madeToOrder' },
      { id: 'v-car-36', sku: 'TA-CAR-36', size: '36', color: 'Negro Carbón', colorHex: '#111511', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 20. Hoodie / buzo
  {
    id: 'prod-buzo-20',
    slug: 'buzo-capota-viajero-carbon',
    name: 'Buzo con capota Viajero Carbón',
    shortDescription:
      'Buzo en algodón perchado liviano para viajes de carretera, noches frescas y desplazamientos de la hinchada.',
    description:
      'Capota forrada, bolsillo canguro delantero y franja auriverde discreta en mangas. Pensado especialmente para traslados a otras ciudades o noches de brisa.',
    categorySlug: 'buzos-y-chaquetas',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 128000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['buzo', 'hoodie', 'saco', 'buso', 'capota', 'sudadera'],
    badge: 'Viaje',
    featured: false,
    publishedAt: '2026-11-09',
    sizeGuideSlug: 'buzos-chaquetas',
    images: [
      makeImg('prod-hoodie-carbon.svg', 'Ilustración de buzo con capota en negro carbón con franja verde y amarilla'),
    ],
    specifications: {
      material: 'Algodón perchado medio 280 g/m²',
      fit: 'Relajado con puños en rib',
      care: 'Lavar al revés en agua fría; secar en plano.',
    },
    variants: [
      { id: 'v-buz-ng-s', sku: 'TA-BUZ-NG-S', size: 'S', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-buz-ng-m', sku: 'TA-BUZ-NG-M', size: 'M', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-buz-ng-l', sku: 'TA-BUZ-NG-L', size: 'L', color: 'Negro Carbón', colorHex: '#111511', availability: 'available' },
      { id: 'v-buz-vd-m', sku: 'TA-BUZ-VD-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-buz-vd-l', sku: 'TA-BUZ-VD-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 21. Lightweight windbreaker
  {
    id: 'prod-rompevientos-21',
    slug: 'rompevientos-liviano-caribe',
    name: 'Rompevientos liviano Caribe',
    shortDescription:
      'Chaqueta rompevientos repelente a llovizna con malla interior transpirable y capota plegable.',
    description:
      'Ligero y fácil de empacar para tardes de lluvia repentina en la costa o viajes a estadios de clima frío. Cremallera frontal completa y bolsillos seguros.',
    categorySlug: 'buzos-y-chaquetas',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 135000,
    availability: 'madeToOrder',
    leadTimeNote: 'Confección bajo pedido; confirmamos disponibilidad de tela y tiempos por WhatsApp.',
    isCustomizable: true,
    searchSynonyms: ['rompevientos', 'chaqueta', 'impermeable', 'cortavientos', 'chompa'],
    featured: false,
    publishedAt: '2026-11-08',
    sizeGuideSlug: 'buzos-chaquetas',
    images: [
      makeImg('prod-rompevientos.svg', 'Ilustración de rompevientos en bloques verde estadio, negro y amarillo'),
    ],
    specifications: {
      material: 'Poliéster impermeable liviano con forro en malla',
      fit: 'Regular con elástico en puños',
    },
    variants: [
      { id: 'v-rom-s', sku: 'TA-ROM-S', size: 'S', color: 'Verde / Negro', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-rom-m', sku: 'TA-ROM-M', size: 'M', color: 'Verde / Negro', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-rom-l', sku: 'TA-ROM-L', size: 'L', color: 'Verde / Negro', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-rom-xl', sku: 'TA-ROM-XL', size: 'XL', color: 'Verde / Negro', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 22. Travel track jacket
  {
    id: 'prod-chaqueta-viaje-22',
    slug: 'chaqueta-deportiva-viaje-auriverde',
    name: 'Chaqueta deportiva de viaje Auriverde',
    shortDescription:
      'Chaqueta cuello alto tipo presentación con cierre completo y bolsillos con cremallera.',
    description:
      'Silueta clásica de concentración futbolera en tela deportiva suave, pensada para desplazamientos de equipo o parches.',
    categorySlug: 'buzos-y-chaquetas',
    collectionSlugs: ['zona-auriverde', 'tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 142000,
    availability: 'madeToOrder',
    leadTimeNote: 'Elaboración bajo pedido individual o por lote para equipos.',
    isCustomizable: true,
    searchSynonyms: ['chaqueta', 'track jacket', 'presentacion', 'sudadera chaqueta'],
    featured: false,
    publishedAt: '2026-11-07',
    sizeGuideSlug: 'buzos-chaquetas',
    images: [
      makeImg('prod-track-jacket.svg', 'Ilustración de chaqueta deportiva cuello alto en verde estadio y detalles amarillos'),
    ],
    specifications: {
      material: 'Poliéster deportivo tricot cepillado liviano',
      fit: 'Regular cuello alto',
    },
    variants: [
      { id: 'v-trj-m', sku: 'TA-TRJ-M', size: 'M', color: 'Verde Estadio', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-trj-l', sku: 'TA-TRJ-L', size: 'L', color: 'Verde Estadio', colorHex: '#125C36', availability: 'madeToOrder' },
      { id: 'v-trj-xl', sku: 'TA-TRJ-XL', size: 'XL', color: 'Verde Estadio', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 23. Dad hat
  {
    id: 'prod-dad-hat-23',
    slug: 'gorra-dad-hat-muralla',
    name: 'Gorra dad hat Muralla',
    shortDescription:
      'Gorra curva desestructurada en dril lavado de algodón con correa trasera regulable.',
    description:
      'Perfil bajo y liviano para uso diario en Cartagena. Aplique frontal sobrio en tonos auriverdes.',
    categorySlug: 'gorras-y-pilusos',
    collectionSlugs: ['zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 40000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['gorra', 'dad hat', 'cachucha', 'algodon', 'visera curva'],
    featured: false,
    publishedAt: '2026-11-06',
    images: [
      makeImg('prod-dad-hat.svg', 'Ilustración de gorra dad hat en dril verde oscuro y negro'),
    ],
    specifications: {
      material: '100% dril de algodón prelavado',
      fit: 'Ajustable con hebilla metálica',
    },
    variants: [
      { id: 'v-dad-vd', sku: 'TA-DAD-VD', size: 'Ajustable', color: 'Verde Oscuro', colorHex: '#0C4226', availability: 'available' },
      { id: 'v-dad-cr', sku: 'TA-DAD-CR', size: 'Ajustable', color: 'Arena', colorHex: '#DFDAC8', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 24. Neck gaiter / bandana
  {
    id: 'prod-cuello-24',
    slug: 'cuello-multiproposito-caribe',
    name: 'Cuello multipropósito Caribe',
    shortDescription:
      'Bandana tubular elástica en microfibra transpirable para sol, moto, entrenamiento o tribuna.',
    description:
      'Protección ligera contra el sol y el polvo sin ahogar. Sublimación integral en colores auriverdes que no destiñe.',
    categorySlug: 'gorras-y-pilusos',
    collectionSlugs: ['tienda-de-la-barra', 'accesorios-y-stickers'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 20000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['cuello', 'buff', 'bandana', 'pañoleta cuello', 'cuello moto'],
    featured: false,
    publishedAt: '2026-11-05',
    images: [
      makeImg('prod-cuello-gaiter.svg', 'Ilustración de cuello multipropósito sublimado verde y amarillo'),
    ],
    specifications: {
      material: 'Microfibra elástica transpirable sin costuras',
      dimensions: '48 × 24 cm aprox.',
    },
    variants: [
      { id: 'v-cue-u', sku: 'TA-CUE-01', size: 'Única', color: 'Trama Auriverde', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 25. Two-pole vertical banner
  {
    id: 'prod-dos-palos-25',
    slug: 'bandera-dos-palos-tribuna',
    name: 'Bandera dos palos de tribuna',
    shortDescription:
      'Pendón vertical con jaretas laterales dobles confeccionado bajo pedido para levantar en gradería.',
    description:
      'Sublimación nítida de alto contraste para visibilidad desde toda la tribuna. Incluye doble canal lateral reforzado (no incluye los palos).',
    categorySlug: 'banderas-y-textiles',
    collectionSlugs: ['tienda-de-la-barra'],
    audience: 'hinchada',
    priceMode: 'fixed',
    basePriceCop: 58000,
    availability: 'madeToOrder',
    leadTimeNote: 'Elaboración bajo pedido; no incluye astas ni tubos.',
    isCustomizable: true,
    searchSynonyms: ['dos palos', 'pendon', 'pendón', 'bandera vertical', 'tribuna'],
    featured: false,
    publishedAt: '2026-11-04',
    images: [
      makeImg('prod-dos-palos.svg', 'Ilustración de bandera vertical dos palos en verde, amarillo y carbón'),
    ],
    specifications: {
      material: 'Poliéster sublimado liviano con costuras reforzadas',
      dimensions: '1,2 × 1 m aprox.',
    },
    variants: [
      { id: 'v-2p-est', sku: 'TA-2P-120', size: '1,2 × 1 m', color: 'Auriverde', colorHex: '#125C36', availability: 'madeToOrder' },
    ],
    provenance: 'demo',
  },

  // 26. Lightweight sublimated scarf
  {
    id: 'prod-bufanda-26',
    slug: 'bufanda-liviana-sublimada',
    name: 'Bufanda liviana sublimada de estadio',
    shortDescription:
      'Bufanda delgada en tela fresca con flecos en extremos, adaptada para agitar en clima cálido.',
    description:
      'A diferencia de las bufandas gruesas de invierno, esta versión liviana está pensada para el clima de Cartagena: cómoda de colgar al cuello o levantar en la salida del equipo.',
    categorySlug: 'banderas-y-textiles',
    collectionSlugs: ['tienda-de-la-barra', 'zona-auriverde'],
    audience: 'hinchada',
    priceMode: 'fixed',
    basePriceCop: 36000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['bufanda', 'chalina', 'estadio', 'aliento', 'sublimada'],
    featured: false,
    publishedAt: '2026-11-03',
    images: [
      makeImg('prod-bufanda-sublimada.svg', 'Ilustración de bufanda liviana sublimada con franjas verdes y amarillas'),
    ],
    specifications: {
      material: 'Poliéster satinado suave doble faz',
      dimensions: '140 × 17 cm aprox.',
    },
    variants: [
      { id: 'v-buf-u', sku: 'TA-BUF-01', size: '140 × 17 cm', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 27. Gym sack / tula
  {
    id: 'prod-tula-27',
    slug: 'tula-deportiva-cancha',
    name: 'Tula deportiva Cancha',
    shortDescription:
      'Bolsa deportiva liviana con cordones gruesos y bolsillo externo con cremallera para guayos o mudada.',
    description:
      'Práctica para ir a jugar microfútbol, entrenar o llevar camiseta de cambio al estadio. Tela resistente al agua en base.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers', 'zona-auriverde'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 34000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['tula', 'gym sack', 'bolsa deportiva', 'morral cuerdas', 'maleta'],
    featured: false,
    publishedAt: '2026-11-02',
    images: [
      makeImg('prod-tula-deportiva.svg', 'Ilustración de tula deportiva en negro carbón y acentos auriverdes'),
    ],
    specifications: {
      material: 'Lona poliéster liviana repelente',
      dimensions: '44 × 34 cm aprox.',
    },
    variants: [
      { id: 'v-tul-ng', sku: 'TA-TUL-NG', size: 'Estándar', color: 'Negro / Amarillo', colorHex: '#111511', availability: 'available' },
      { id: 'v-tul-vd', sku: 'TA-TUL-VD', size: 'Estándar', color: 'Verde Estadio', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 28. Waist bag / canguro
  {
    id: 'prod-canguro-28',
    slug: 'canguro-urbano-previa',
    name: 'Canguro urbano La Previa',
    shortDescription:
      'Riñonera resistente con doble compartimento con cremallera y correa ajustable cruzada o a la cintura.',
    description:
      'Espacio seguro para celular, documentos, llaves y boleta el día de partido. Correa ancha con hebilla de liberación rápida.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers', 'tienda-de-la-barra'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 48000,
    availability: 'available',
    isCustomizable: false,
    searchSynonyms: ['canguro', 'riñonera', 'rinonera', 'bolso cruzado', 'waist bag'],
    featured: false,
    publishedAt: '2026-11-01',
    images: [
      makeImg('prod-canguro-urbano.svg', 'Ilustración de canguro negro carbón con cierre y detalles verde y amarillo'),
    ],
    specifications: {
      material: 'Lona poliéster alta resistencia',
      dimensions: '28 × 14 × 7 cm aprox.',
    },
    variants: [
      { id: 'v-can-ng', sku: 'TA-CAN-NG', size: 'Única', color: 'Negro / Auriverde', colorHex: '#111511', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 29. Fabric wristband
  {
    id: 'prod-manilla-29',
    slug: 'manilla-tejida-auriverde',
    name: 'Manilla tejida Auriverde (set × 2)',
    shortDescription:
      'Par de manillas en cinta tejida suave con cierre corredizo ajustable y colores firmes.',
    description:
      'Detalle sencillo para llevar todos los días o compartir con el parche. No irrita la piel y seca rápido.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 12000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['manilla', 'pulsera', 'brazalete', 'cinta muñeca'],
    featured: false,
    publishedAt: '2026-10-30',
    images: [
      makeImg('prod-manilla-tejida.svg', 'Ilustración de par de manillas tejidas verde estadio y amarillo'),
    ],
    specifications: {
      material: 'Cinta poliéster tejida con nudo deslizable',
      dimensions: 'Ajustable para muñeca adulto o juvenil',
    },
    variants: [
      { id: 'v-man-2', sku: 'TA-MAN-S2', size: 'Ajustable', color: 'Set × 2 Auriverde', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },

  // 30. Microfiber sports towel
  {
    id: 'prod-toalla-30',
    slug: 'toalla-microfibra-deportiva',
    name: 'Toalla deportiva de microfibra',
    shortDescription:
      'Toalla compacta de secado rápido sublimada para gimnasio, partido de microfútbol o jornada soleada.',
    description:
      'Ligera y absorbente, incluye cinta elástica para enrollarla fácilmente en la tula deportiva.',
    categorySlug: 'accesorios',
    collectionSlugs: ['accesorios-y-stickers'],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 32000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['toalla', 'microfibra', 'gimnasio', 'deportiva', 'secado rapido'],
    featured: false,
    publishedAt: '2026-10-29',
    images: [
      makeImg('prod-toalla-microfibra.svg', 'Ilustración de toalla deportiva de microfibra en verde y amarillo'),
    ],
    specifications: {
      material: 'Microfibra deportiva 240 g/m²',
      dimensions: '90 × 40 cm aprox.',
    },
    variants: [
      { id: 'v-toa-u', sku: 'TA-TOA-01', size: '90 × 40 cm', color: 'Verde / Amarillo', colorHex: '#125C36', availability: 'available' },
    ],
    provenance: 'demo',
  },
];
