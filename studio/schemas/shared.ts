import { defineField } from 'sanity';

export const provenanceField = defineField({
  name: 'provenance',
  title: 'Origen del contenido',
  type: 'string',
  description:
    'Los registros marcados como "Demostración" se bloquean automáticamente en compilaciones de producción.',
  options: {
    list: [
      { title: 'Verificado (apto para producción)', value: 'verified' },
      { title: 'Demostración (solo vista previa)', value: 'demo' },
    ],
    layout: 'radio',
  },
  initialValue: 'verified',
  validation: (Rule) => Rule.required(),
});

export function accessibleImageField(name: string, title: string, required = true) {
  return defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Texto alternativo (accesibilidad)',
        type: 'string',
        description:
          'Describe brevemente qué se ve en la imagen para lectores de pantalla.',
        validation: (Rule) =>
          Rule.required()
            .min(5)
            .error('Agrega un texto alternativo claro (mínimo 5 caracteres).'),
      }),
      defineField({
        name: 'kind',
        title: 'Tipo de imagen',
        type: 'string',
        options: {
          list: [
            { title: 'Fotografía de producto', value: 'product' },
            { title: 'Uso / estilo de vida', value: 'lifestyle' },
            { title: 'Campaña / editorial', value: 'campaign' },
            { title: 'Fotografía comunitaria real', value: 'community' },
            { title: 'Ilustrativa / maqueta', value: 'illustrative' },
          ],
        },
        initialValue: 'product',
      }),
      defineField({
        name: 'isIllustrative',
        title: '¿Es imagen ilustrativa o de referencia?',
        type: 'boolean',
        initialValue: false,
      }),
      defineField({
        name: 'caption',
        title: 'Pie de foto (opcional)',
        type: 'string',
      }),
    ],
    validation: required ? (Rule) => Rule.required() : undefined,
  });
}
