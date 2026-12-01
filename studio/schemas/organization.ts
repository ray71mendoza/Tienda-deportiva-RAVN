import { defineField, defineType } from 'sanity';
import { accessibleImageField, provenanceField } from './shared';

export const organizationPage = defineType({
  name: 'organizationPage',
  title: 'Página institucional (La barra)',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Titular principal',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introducción aprobada',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'enterpriseStory',
      title: 'Historia del emprendimiento textil (párrafos)',
      type: 'array',
      of: [{ type: 'text', rows: 3 }],
    }),
    defineField({
      name: 'cityConnection',
      title: 'Relación con Cartagena de Indias',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mission',
      title: 'Misión o propósito (opcional)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'values',
      title: 'Principios o valores',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Título', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 2, validation: (Rule) => Rule.required() }),
          ],
        },
      ],
    }),
    defineField({
      name: 'pendingFactsNotice',
      title: 'Aviso interno de vista previa (solo se muestra en preview)',
      type: 'text',
      rows: 2,
    }),
    accessibleImageField('heroImage', 'Fotografía del taller u organización'),
    provenanceField,
  ],
  preview: {
    select: { title: 'headline' },
  },
});

export const socialProject = defineType({
  name: 'socialProject',
  title: 'Proyecto de labor social',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre del proyecto o iniciativa',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'title', maxLength: 90 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Estado del proyecto',
      type: 'string',
      options: {
        list: [
          { title: 'En curso', value: 'en-curso' },
          { title: 'Realizado / finalizado', value: 'finalizado' },
          { title: 'Planeado', value: 'planeado' },
        ],
      },
      initialValue: 'en-curso',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'period',
      title: 'Fecha o periodo (ej. Noviembre 2026)',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación general (barrio o zona de Cartagena)',
      type: 'string',
    }),
    defineField({
      name: 'summary',
      title: 'Resumen verificado',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Desarrollo de la historia (párrafos)',
      type: 'array',
      of: [{ type: 'text', rows: 4 }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'approvedOutcomes',
      title: 'Resultados aprobados y comprobables (opcional)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    accessibleImageField('coverImage', 'Fotografía principal real (opcional)', false),
    defineField({
      name: 'gallery',
      title: 'Galería fotográfica real (opcional)',
      type: 'array',
      of: [accessibleImageField('photo', 'Fotografía')],
    }),
    provenanceField,
  ],
  preview: {
    select: {
      title: 'title',
      period: 'period',
      status: 'status',
      media: 'coverImage',
    },
    prepare({ title, period, status, media }) {
      return {
        title,
        subtitle: [status, period].filter(Boolean).join(' · '),
        media,
      };
    },
  },
});
