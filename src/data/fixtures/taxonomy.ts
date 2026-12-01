import type { Category, Collection } from '@/domain/types';

export const DEMO_COLLECTIONS: Collection[] = [
  {
    id: 'col-tienda-barra',
    slug: 'tienda-de-la-barra',
    name: 'Tienda de la Barra',
    eyebrow: 'Identidad de tribuna',
    shortDescription:
      'Esqueletos microperforados, camisetas de aliento, pilusos, gorras, bufandas y banderas para llevar al estadio.',
    story:
      'Indumentaria pensada para el aguante en la tribuna y la previa con el parche. Prendas transpirables para el clima de Cartagena, piezas de viaje y textiles de aliento hechos bajo pedido.',
    order: 1,
    featured: true,
    image: {
      url: '/images/catalog/cat-tribuna.svg',
      alt: 'Ilustración de colección Tienda de la Barra con indumentaria auriverde de tribuna',
      width: 960,
      height: 720,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'col-zona-auriverde',
    slug: 'zona-auriverde',
    name: 'Zona Auriverde',
    eyebrow: 'Hinchada y ciudad',
    shortDescription:
      'Camisetas de inspiración retro, ediciones urbanas inspiradas en Cartagena, conjuntos infantiles y línea para mascotas.',
    story:
      'Piezas versátiles para vestir los colores todos los días: guiños clásicos del fútbol, cortes relajados para la calle y opciones para toda la familia, incluidos los más pequeños y las mascotas.',
    order: 2,
    featured: true,
    image: {
      url: '/images/catalog/cat-zona-auriverde.svg',
      alt: 'Ilustración de colección Zona Auriverde con camiseta retro y detalles urbanos',
      width: 960,
      height: 720,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'col-accesorios-stickers',
    slug: 'accesorios-y-stickers',
    name: 'Accesorios y stickers',
    eyebrow: 'Detalles cotidianos',
    shortDescription:
      'Paquetes de stickers troquelados, llaveros textiles, manillas, tulas deportivas, canguros y toallas de microfibra.',
    story:
      'Accesorios prácticos para el día de partido, la cancha del barrio o la mochila diaria. Detalles en clave verde y amarilla fáciles de combinar o regalar.',
    order: 3,
    featured: true,
    image: {
      url: '/images/catalog/cat-accesorios.svg',
      alt: 'Ilustración de colección Accesorios y stickers auriverdes',
      width: 960,
      height: 720,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
];

export const DEMO_CATEGORIES: Category[] = [
  {
    id: 'cat-camisetas-esqueletos',
    slug: 'camisetas-y-esqueletos',
    name: 'Camisetas y esqueletos',
    description:
      'Camisetas futboleras, esqueletos transpirables, suéteres casuales, polos y ediciones retro.',
    order: 1,
    image: {
      url: '/images/catalog/prod-jersey-auriverde.svg',
      alt: 'Ilustración de categoría Camisetas y esqueletos',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-buzos-chaquetas',
    slug: 'buzos-y-chaquetas',
    name: 'Buzos y chaquetas',
    description:
      'Buzos con capota, rompevientos livianos y chaquetas deportivas de viaje.',
    order: 2,
    image: {
      url: '/images/catalog/prod-hoodie-carbon.svg',
      alt: 'Ilustración de categoría Buzos y chaquetas',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-pantalonetas',
    slug: 'pantalonetas-y-bermudas',
    name: 'Pantalonetas y bermudas',
    description:
      'Pantalonetas deportivas livianas y bermudas casuales o cargo para clima cálido.',
    order: 3,
    image: {
      url: '/images/catalog/prod-shorts-estadio.svg',
      alt: 'Ilustración de categoría Pantalonetas y bermudas',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-gorras-pilusos',
    slug: 'gorras-y-pilusos',
    name: 'Gorras y pilusos',
    description:
      'Gorras trucker, dad hats, pilusos reversibles y cuellos multipropósito.',
    order: 4,
    image: {
      url: '/images/catalog/prod-piluso-reversible.svg',
      alt: 'Ilustración de categoría Gorras y pilusos',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-banderas-bufandas',
    slug: 'banderas-y-textiles',
    name: 'Banderas y textiles de tribuna',
    description:
      'Banderas de asta, tirantes verticales, trapos de frente hechos bajo pedido y bufandas.',
    order: 5,
    image: {
      url: '/images/catalog/prod-bandera-asta.svg',
      alt: 'Ilustración de categoría Banderas y textiles de tribuna',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-infantil-mascotas',
    slug: 'infantil-y-mascotas',
    name: 'Infantil y mascotas',
    description:
      'Conjuntos deportivos para niños y prendas o pañoletas para mascotas.',
    order: 6,
    image: {
      url: '/images/catalog/prod-conjunto-infantil.svg',
      alt: 'Ilustración de categoría Infantil y mascotas',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
  {
    id: 'cat-accesorios',
    slug: 'accesorios',
    name: 'Accesorios y stickers',
    description:
      'Stickers troquelados, llaveros textiles, manillas, tulas, canguros y más.',
    order: 7,
    image: {
      url: '/images/catalog/prod-sticker-pack.svg',
      alt: 'Ilustración de categoría Accesorios y stickers',
      width: 800,
      height: 1000,
      kind: 'illustrative',
      isIllustrative: true,
    },
    provenance: 'demo',
  },
];
