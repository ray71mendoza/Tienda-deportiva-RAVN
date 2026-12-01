import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración general del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Nombre de la marca',
      type: 'string',
      description: 'Nombre visible en encabezado, pie de página y títulos SEO.',
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: 'isProvisionalBrand',
      title: '¿La marca sigue siendo provisional?',
      type: 'boolean',
      description:
        'Desactiva esta casilla solo cuando el nombre definitivo de la tienda esté aprobado.',
      initialValue: true,
    }),
    defineField({
      name: 'supporterOrgName',
      title: 'Nombre confirmado de la organización (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'tagline',
      title: 'Frase principal de marca',
      type: 'string',
      initialValue: 'Los colores se llevan puestos.',
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      type: 'string',
      initialValue: 'Cartagena de Indias, Colombia',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'Número de WhatsApp (formato internacional sin +)',
      type: 'string',
      description: 'Ejemplo para Colombia: 573001234567.',
      validation: (Rule) =>
        Rule.regex(/^[0-9]{10,15}$/, {
          name: 'número internacional',
        }).warning('Usa solo dígitos en formato internacional (ej. 573001234567).'),
    }),
    defineField({
      name: 'businessEmail',
      title: 'Correo comercial visible (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Dirección física confirmada (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'hours',
      title: 'Horario de atención confirmado (opcional)',
      type: 'string',
    }),
    defineField({
      name: 'deliverySummary',
      title: 'Resumen breve de entregas',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'socialLinks',
      title: 'Redes sociales aprobadas',
      type: 'object',
      fields: [
        defineField({ name: 'instagram', title: 'Instagram (URL)', type: 'url' }),
        defineField({ name: 'facebook', title: 'Facebook (URL)', type: 'url' }),
        defineField({ name: 'tiktok', title: 'TikTok (URL)', type: 'url' }),
        defineField({ name: 'x', title: 'X / Twitter (URL)', type: 'url' }),
      ],
    }),
    defineField({
      name: 'announcement',
      title: 'Franja de anuncio superior (opcional)',
      type: 'object',
      fields: [
        defineField({ name: 'enabled', title: 'Mostrar franja', type: 'boolean', initialValue: false }),
        defineField({ name: 'text', title: 'Texto del anuncio', type: 'string' }),
        defineField({ name: 'ctaLabel', title: 'Texto del enlace (opcional)', type: 'string' }),
        defineField({ name: 'href', title: 'Ruta del enlace (ej. /tienda)', type: 'string' }),
      ],
    }),
    defineField({
      name: 'seoDefaultTitle',
      title: 'Título SEO por defecto',
      type: 'string',
    }),
    defineField({
      name: 'seoDefaultDescription',
      title: 'Descripción SEO por defecto',
      type: 'text',
      rows: 2,
    }),
  ],
  preview: {
    select: { title: 'brandName', subtitle: 'city' },
  },
});
