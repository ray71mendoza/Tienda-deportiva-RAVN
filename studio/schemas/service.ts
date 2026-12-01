import { defineField, defineType } from 'sanity';
import { accessibleImageField, provenanceField } from './shared';

export const service = defineType({
  name: 'service',
  title: 'Servicio del taller',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del servicio',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 80 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Estado operativo',
      type: 'string',
      options: {
        list: [
          { title: 'Confirmado (visible en la web)', value: 'confirmed' },
          { title: 'Prospectivo / en evaluación (oculto al público)', value: 'prospective' },
        ],
        layout: 'radio',
      },
      initialValue: 'confirmed',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'inquiryType',
      title: 'Tipo de formulario de consulta',
      type: 'string',
      options: {
        list: [
          { title: 'Cotización textil (prenda, cantidad, tallas, arte)', value: 'textile' },
          { title: 'Consulta de asesoría deportiva (formulario corto)', value: 'advisory' },
        ],
        layout: 'radio',
      },
      initialValue: 'textile',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Descripción corta',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(220),
    }),
    defineField({
      name: 'description',
      title: 'Descripción detallada',
      type: 'text',
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'useCases',
      title: 'Pensado para (casos de uso)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'examples',
      title: 'Ejemplos de aplicación',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    accessibleImageField('image', 'Imagen del servicio'),
    defineField({
      name: 'order',
      title: 'Orden de aparición',
      type: 'number',
      initialValue: 1,
    }),
    provenanceField,
  ],
  preview: {
    select: { title: 'title', status: 'status', media: 'image' },
    prepare({ title, status, media }) {
      return {
        title,
        subtitle:
          status === 'prospective'
            ? 'En evaluación (no publicado al público)'
            : 'Servicio confirmado',
        media,
      };
    },
  },
});
