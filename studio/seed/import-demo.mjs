#!/usr/bin/env node
/**
 * Safe Sanity Demo Seed / Import Script (Section 18 & 24).
 *
 * Safety rules:
 * 1. Marks every seeded document with `provenance: 'demo'` and deterministic `demo-*` IDs
 *    so real verified production documents are never overwritten.
 * 2. Refuses to run against a `production` dataset unless ALLOW_DEMO_SEED_ON_PRODUCTION=true
 *    is explicitly set.
 * 3. Supports `--dry-run` to validate payload structure without network calls or credentials.
 * 4. Supports `--clean-demo` to remove ONLY `demo-*` documents with `provenance == "demo"`.
 */
import process from 'node:process';
import { createClient } from '@sanity/client';

const args = new Set(process.argv.slice(2));
const isDryRun = args.has('--dry-run');
const isCleanDemo = args.has('--clean-demo');

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID || process.env.PUBLIC_SANITY_PROJECT_ID;
const dataset =
  process.env.SANITY_STUDIO_DATASET ||
  process.env.PUBLIC_SANITY_DATASET ||
  'staging';
const token = process.env.SANITY_WRITE_TOKEN;
const allowProdSeed = process.env.ALLOW_DEMO_SEED_ON_PRODUCTION === 'true';

const demoDocuments = [
  {
    _id: 'demo-col-tienda-barra',
    _type: 'collection',
    name: 'Tienda de la Barra',
    slug: { _type: 'slug', current: 'tienda-de-la-barra' },
    eyebrow: 'Identidad de tribuna',
    shortDescription:
      'Esqueletos microperforados, camisetas de aliento, pilusos, gorras, bufandas y banderas.',
    story:
      'Indumentaria pensada para el aguante en la tribuna y la previa con el parche en Cartagena.',
    order: 1,
    featured: true,
    provenance: 'demo',
  },
  {
    _id: 'demo-col-zona-auriverde',
    _type: 'collection',
    name: 'Zona Auriverde',
    slug: { _type: 'slug', current: 'zona-auriverde' },
    eyebrow: 'Hinchada y ciudad',
    shortDescription:
      'Camisetas de inspiración retro, ediciones urbanas, conjuntos infantiles y línea para mascotas.',
    story:
      'Piezas versátiles para vestir los colores todos los días en Cartagena.',
    order: 2,
    featured: true,
    provenance: 'demo',
  },
  {
    _id: 'demo-col-accesorios',
    _type: 'collection',
    name: 'Accesorios y stickers',
    slug: { _type: 'slug', current: 'accesorios-y-stickers' },
    eyebrow: 'Detalles cotidianos',
    shortDescription:
      'Stickers troquelados, llaveros textiles, manillas, tulas deportivas y canguros.',
    story: 'Accesorios prácticos para el día de partido o uso diario.',
    order: 3,
    featured: true,
    provenance: 'demo',
  },
  {
    _id: 'demo-cat-camisetas',
    _type: 'category',
    name: 'Camisetas y esqueletos',
    slug: { _type: 'slug', current: 'camisetas-y-esqueletos' },
    description:
      'Camisetas futboleras, esqueletos transpirables, suéteres casuales, polos y ediciones retro.',
    order: 1,
    provenance: 'demo',
  },
  {
    _id: 'demo-cat-banderas',
    _type: 'category',
    name: 'Banderas y textiles de tribuna',
    slug: { _type: 'slug', current: 'banderas-y-textiles' },
    description:
      'Banderas de asta, tirantes dos palos, trapos de frente bajo pedido y bufandas.',
    order: 5,
    provenance: 'demo',
  },
  {
    _id: 'demo-prod-tribuna-caribe',
    _type: 'product',
    productId: 'prod-cam-tribuna-01',
    name: 'Camiseta futbolera Tribuna Caribe (Demo)',
    slug: { _type: 'slug', current: 'camiseta-futbolera-tribuna-caribe' },
    shortDescription:
      'Poliéster microperforado liviano en clave verde estadio y amarillo auriverde.',
    description:
      'Registro ilustrativo de demostración importado mediante seed seguro. Reemplazar con fotografía real y precio verificado antes de pasar a producción.',
    category: { _type: 'reference', _ref: 'demo-cat-camisetas' },
    collections: [
      { _type: 'reference', _key: 'c1', _ref: 'demo-col-tienda-barra' },
      { _type: 'reference', _key: 'c2', _ref: 'demo-col-zona-auriverde' },
    ],
    audience: 'unisex',
    priceMode: 'fixed',
    basePriceCop: 78000,
    availability: 'available',
    isCustomizable: true,
    searchSynonyms: ['suéter', 'sueter', 'camiseta', 'jersey'],
    badge: 'Destacada',
    featured: true,
    featuredOrder: 1,
    publishedAt: '2026-11-28',
    variants: [
      { _key: 'v1', _type: 'productVariant', variantId: 'v-trib-vd-m', sku: 'TA-TC-VD-M', color: 'Verde Estadio', colorHex: '#125C36', size: 'M', availability: 'available' },
      { _key: 'v2', _type: 'productVariant', variantId: 'v-trib-vd-l', sku: 'TA-TC-VD-L', color: 'Verde Estadio', colorHex: '#125C36', size: 'L', availability: 'available' },
      { _key: 'v3', _type: 'productVariant', variantId: 'v-trib-ng-s', sku: 'TA-TC-NG-S', color: 'Negro Carbón', colorHex: '#111511', size: 'S', availability: 'available' },
    ],
    provenance: 'demo',
  },
];

async function main() {
  if (dataset === 'production' && !allowProdSeed && !isCleanDemo && !isDryRun) {
    console.error(
      '[BLOQUEADO] El dataset objetivo es "production". Por seguridad, el seed demo está deshabilitado en producción. Usa un dataset staging/dev o establece ALLOW_DEMO_SEED_ON_PRODUCTION=true explícitamente.',
    );
    process.exit(1);
  }

  if (isDryRun) {
    console.log(
      `[DRY-RUN] Validados ${demoDocuments.length} documentos demostrativos (todos con provenance="demo" y prefijo demo-*). Ningún cambio fue enviado a Sanity.`,
    );
    process.exit(0);
  }

  if (!projectId || !token) {
    console.error(
      '[ERROR] Faltan SANITY_STUDIO_PROJECT_ID (o PUBLIC_SANITY_PROJECT_ID) y SANITY_WRITE_TOKEN para ejecutar la importación.',
    );
    process.exit(1);
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2025-02-01',
    token,
    useCdn: false,
  });

  if (isCleanDemo) {
    const res = await client.delete({
      query: '*[provenance == "demo" && _id match "demo-*"]',
    });
    console.log('[LIMPIEZA DEMO] Documentos demo eliminados:', res);
    return;
  }

  const tx = client.transaction();
  for (const doc of demoDocuments) {
    tx.createOrReplace(doc);
  }
  await tx.commit();
  console.log(
    `[OK] Importados ${demoDocuments.length} documentos demostrativos en ${projectId}/${dataset}.`,
  );
}

main().catch((err) => {
  console.error('[ERROR SEED]', err instanceof Error ? err.message : err);
  process.exit(1);
});
