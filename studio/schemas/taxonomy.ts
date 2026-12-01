import { defineField, defineType } from 'sanity';
import { accessibleImageField, provenanceField } from './shared';

export const category = defineType({
  name: 'category',
  title: 'Categoría de producto',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 80 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción breve',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
      initialValue: 10,
    }),
    accessibleImageField('image', 'Imagen de categoría'),
    provenanceField,
  ],
  preview: {
    select: { title: 'name', subtitle: 'slug.current', media: 'image' },
  },
});

export const collection = defineType({
  name: 'collection',
  title: 'Colección comercial',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre de la colección',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 80 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eyebrow',
      title: 'Etiqueta superior',
      type: 'string',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Descripción corta (tarjetas)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'story',
      title: 'Historia de la colección',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
      initialValue: 1,
    }),
    defineField({
      name: 'featured',
      title: 'Destacar en portada',
      type: 'boolean',
      initialValue: true,
    }),
    accessibleImageField('image', 'Imagen editorial de colección'),
    provenanceField,
  ],
  preview: {
    select: { title: 'name', subtitle: 'eyebrow', media: 'image' },
  },
});
