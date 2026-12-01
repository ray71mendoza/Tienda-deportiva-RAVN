import { defineField, defineType } from 'sanity';
import { provenanceField } from './shared';

export const faq = defineType({
  name: 'faq',
  title: 'Pregunta frecuente',
  type: 'document',
  fields: [
    defineField({
      name: 'category',
      title: 'Grupo temático',
      type: 'string',
      options: {
        list: [
          { title: 'Pedidos por WhatsApp', value: 'pedidos' },
          { title: 'Tallas y calce', value: 'tallas' },
          { title: 'Taller y personalizados', value: 'taller' },
          { title: 'Envíos y cambios', value: 'envios' },
        ],
      },
      initialValue: 'pedidos',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'question',
      title: 'Pregunta',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'answer',
      title: 'Respuesta clara',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      initialValue: 10,
    }),
    provenanceField,
  ],
  preview: {
    select: { title: 'question', subtitle: 'category' },
  },
});

export const sizeGuide = defineType({
  name: 'sizeGuide',
  title: 'Guía de tallas',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título de la tabla',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Identificador (ancla URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 60 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'garmentScope',
      title: 'Prendas a las que aplica',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'note',
      title: 'Nota aclaratoria (cm)',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'isIllustrative',
      title: '¿Medidas aún ilustrativas (no medidas finales)?',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'columns',
      title: 'Encabezados de columna',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: 'rows',
      title: 'Filas de la tabla',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'cells',
              title: 'Valores de la fila (en orden de columnas)',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (Rule) => Rule.required().min(2),
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'howToMeasure',
      title: 'Instrucciones para tomar medidas',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    provenanceField,
  ],
  preview: {
    select: { title: 'title', subtitle: 'garmentScope' },
  },
});

export const policyPage = defineType({
  name: 'policyPage',
  title: 'Página de políticas e información',
  type: 'document',
  fields: [
    defineField({
      name: 'slug',
      title: 'Ruta de política',
      type: 'slug',
      description: 'Usa "privacidad" o "envios-y-cambios".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtítulo',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'status',
      title: 'Estado de aprobación',
      type: 'string',
      options: {
        list: [
          { title: 'Borrador (pendiente de revisión)', value: 'draft' },
          { title: 'Aprobada para producción', value: 'approved' },
        ],
        layout: 'radio',
      },
      initialValue: 'draft',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'lastUpdatedNote',
      title: 'Nota de vigencia o actualización',
      type: 'string',
    }),
    defineField({
      name: 'sections',
      title: 'Secciones del documento',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'heading', title: 'Subtítulo', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'paragraphs',
              title: 'Párrafos',
              type: 'array',
              of: [{ type: 'text', rows: 3 }],
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
        },
      ],
    }),
    provenanceField,
  ],
  preview: {
    select: { title: 'title', status: 'status' },
    prepare({ title, status }) {
      return {
        title,
        subtitle: status === 'approved' ? 'Aprobada' : 'Borrador pendiente',
      };
    },
  },
});
