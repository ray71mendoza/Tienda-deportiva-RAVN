import { defineField, defineType } from 'sanity';
import { accessibleImageField, provenanceField } from './shared';

export const productVariant = defineType({
  name: 'productVariant',
  title: 'Variante de producto',
  type: 'object',
  fields: [
    defineField({
      name: 'variantId',
      title: 'ID estable de variante',
      type: 'string',
      description:
        'Identificador único que NO cambia aunque edites el nombre del color o el orden (ej. v-cam-vd-m).',
      validation: (Rule) =>
        Rule.required()
          .regex(/^[a-z0-9-]+$/, { name: 'identificador estable' })
          .error('Usa solo minúsculas, números y guiones (ej. v-cam-vd-m).'),
    }),
    defineField({
      name: 'sku',
      title: 'Referencia / SKU',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Color',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'colorHex',
      title: 'Código hexadecimal de muestra (opcional)',
      type: 'string',
      description: 'Ej.: #125C36',
      validation: (Rule) =>
        Rule.regex(/^#[0-9A-Fa-f]{6}$/, { name: 'hexadecimal' }),
    }),
    defineField({
      name: 'size',
      title: 'Talla o medida',
      type: 'string',
      description: 'Ej.: S, M, L, XL, Única, 1,5 × 1 m.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceCop',
      title: 'Precio específico en COP (opcional)',
      type: 'number',
      description:
        'Solo llénalo si esta variante cuesta distinto al precio base. Usa pesos enteros sin decimales.',
      validation: (Rule) => Rule.integer().positive(),
    }),
    defineField({
      name: 'availability',
      title: 'Disponibilidad manual',
      type: 'string',
      options: {
        list: [
          { title: 'Disponible', value: 'available' },
          { title: 'Bajo pedido', value: 'madeToOrder' },
          { title: 'Agotado', value: 'soldOut' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'leadTimeNote',
      title: 'Nota de tiempo estimado (solo si es Bajo pedido)',
      type: 'string',
    }),
    accessibleImageField('image', 'Imagen específica de variante (opcional)', false),
  ],
  preview: {
    select: {
      color: 'color',
      size: 'size',
      sku: 'sku',
      availability: 'availability',
      priceCop: 'priceCop',
    },
    prepare({ color, size, sku, availability, priceCop }) {
      const statusMap: Record<string, string> = {
        available: 'Disponible',
        madeToOrder: 'Bajo pedido',
        soldOut: 'Agotado',
      };
      const priceLabel = priceCop ? ` · $${priceCop} COP` : '';
      return {
        title: `${color || 'Sin color'} · ${size || 'Sin talla'}`,
        subtitle: `${sku || 'Sin SKU'} · ${statusMap[availability] || availability}${priceLabel}`,
      };
    },
  },
});

export const product = defineType({
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'productId',
      title: 'ID estable del producto',
      type: 'string',
      description: 'No modificar después de publicar (identifica el producto en carritos).',
      validation: (Rule) =>
        Rule.required().regex(/^[a-z0-9-]+$/, { name: 'identificador estable' }),
    }),
    defineField({
      name: 'name',
      title: 'Nombre del producto',
      type: 'string',
      validation: (Rule) => Rule.required().min(3),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Resumen corto (tarjetas y SEO)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: 'description',
      title: 'Descripción completa',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría de prenda o artículo',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'collections',
      title: 'Colecciones donde aparece',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'collection' }] }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'audience',
      title: 'Público objetivo',
      type: 'string',
      options: {
        list: [
          { title: 'Unisex', value: 'unisex' },
          { title: 'Adulto', value: 'adulto' },
          { title: 'Infantil', value: 'infantil' },
          { title: 'Mascotas', value: 'mascotas' },
          { title: 'Tribuna / Parche', value: 'hinchada' },
        ],
      },
      initialValue: 'unisex',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceMode',
      title: 'Modalidad de precio',
      type: 'string',
      options: {
        list: [
          { title: 'Precio fijo (COP)', value: 'fixed' },
          { title: 'Desde (varía según talla/medida)', value: 'from' },
          { title: 'Solo bajo cotización (no muestra $0)', value: 'quote' },
        ],
        layout: 'radio',
      },
      initialValue: 'fixed',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'basePriceCop',
      title: 'Precio base en pesos colombianos (COP)',
      type: 'number',
      description: 'Entero sin puntos ni decimales (ej. 78000). Dejar vacío si es solo bajo cotización.',
      hidden: ({ document }) => document?.priceMode === 'quote',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const mode = context.document?.priceMode;
          if (mode === 'quote') return true;
          if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
            return 'Ingresa un valor entero positivo en COP para productos con precio publicado.';
          }
          return true;
        }),
    }),
    defineField({
      name: 'availability',
      title: 'Disponibilidad general manual',
      type: 'string',
      options: {
        list: [
          { title: 'Disponible', value: 'available' },
          { title: 'Bajo pedido', value: 'madeToOrder' },
          { title: 'Agotado', value: 'soldOut' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'leadTimeNote',
      title: 'Nota de tiempo de elaboración (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'isCustomizable',
      title: '¿Admite personalización en taller?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'customizationNote',
      title: 'Nota sobre personalización (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'searchSynonyms',
      title: 'Sinónimos locales de búsqueda',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Ej.: suéter, esqueleto, piluso, cachucha, trapo.',
    }),
    defineField({
      name: 'badge',
      title: 'Etiqueta destacada corta (opcional)',
      type: 'string',
      description: 'Ej.: Nuevo, Clima Caribe, Reversible.',
    }),
    defineField({
      name: 'featured',
      title: 'Destacar en portada',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featuredOrder',
      title: 'Orden entre destacados',
      type: 'number',
      hidden: ({ document }) => !document?.featured,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Fecha de publicación',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sizeGuide',
      title: 'Guía de tallas asociada (opcional)',
      type: 'reference',
      to: [{ type: 'sizeGuide' }],
    }),
    defineField({
      name: 'images',
      title: 'Galería de imágenes',
      type: 'array',
      of: [accessibleImageField('item', 'Imagen')],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'specifications',
      title: 'Especificaciones de prenda',
      type: 'object',
      fields: [
        defineField({ name: 'material', title: 'Material / Tela', type: 'string' }),
        defineField({ name: 'fit', title: 'Corte / Calce', type: 'string' }),
        defineField({ name: 'dimensions', title: 'Dimensiones (cm o m)', type: 'string' }),
        defineField({ name: 'care', title: 'Cuidados de lavado', type: 'string' }),
        defineField({ name: 'productionMode', title: 'Modo de elaboración', type: 'string' }),
      ],
    }),
    defineField({
      name: 'variants',
      title: 'Variantes reales (color + talla)',
      type: 'array',
      of: [{ type: 'productVariant' }],
      validation: (Rule) =>
        Rule.required()
          .min(1)
          .custom((variants) => {
            if (!Array.isArray(variants)) return true;
            const ids = new Set<string>();
            const combos = new Set<string>();
            for (const raw of variants) {
              const v = raw as { variantId?: string; color?: string; size?: string };
              if (v.variantId) {
                if (ids.has(v.variantId)) {
                  return `El ID de variante "${v.variantId}" está duplicado.`;
                }
                ids.add(v.variantId);
              }
              const combo = `${(v.color ?? '').toLowerCase()}::${(v.size ?? '').toLowerCase()}`;
              if (combos.has(combo)) {
                return `La combinación color/talla "${v.color} · ${v.size}" está repetida.`;
              }
              combos.add(combo);
            }
            return true;
          }),
    }),
    provenanceField,
  ],
  preview: {
    select: {
      title: 'name',
      priceMode: 'priceMode',
      basePriceCop: 'basePriceCop',
      availability: 'availability',
      provenance: 'provenance',
      media: 'images.0',
    },
    prepare({ title, priceMode, basePriceCop, availability, provenance, media }) {
      const priceStr =
        priceMode === 'quote'
          ? 'Cotizar'
          : basePriceCop
            ? `$${Number(basePriceCop).toLocaleString('es-CO')} COP`
            : 'Sin precio';
      const provTag = provenance === 'demo' ? ' [DEMO]' : '';
      return {
        title: `${title}${provTag}`,
        subtitle: `${priceStr} · ${availability}`,
        media,
      };
    },
  },
});
