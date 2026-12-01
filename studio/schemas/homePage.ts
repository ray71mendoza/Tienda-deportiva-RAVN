import { defineField, defineType } from 'sanity';
import { accessibleImageField, provenanceField } from './shared';

export const homePage = defineType({
  name: 'homePage',
  title: 'Portada (Inicio)',
  type: 'document',
  fields: [
    defineField({ name: 'heroEyebrow', title: 'Antetítulo principal', type: 'string' }),
    defineField({
      name: 'heroHeadline',
      title: 'Titular principal (Hero)',
      type: 'string',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Bajada principal',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required().max(240),
    }),
    defineField({ name: 'heroPrimaryCtaLabel', title: 'Botón principal', type: 'string' }),
    defineField({ name: 'heroPrimaryCtaHref', title: 'Ruta botón principal', type: 'string' }),
    defineField({ name: 'heroSecondaryCtaLabel', title: 'Botón secundario', type: 'string' }),
    defineField({ name: 'heroSecondaryCtaHref', title: 'Ruta botón secundario', type: 'string' }),
    accessibleImageField('heroImage', 'Imagen principal (Hero)'),
    defineField({ name: 'editorialStoryEyebrow', title: 'Antetítulo historia editorial', type: 'string' }),
    defineField({ name: 'editorialStoryHeadline', title: 'Titular historia editorial', type: 'string' }),
    defineField({ name: 'editorialStoryBody', title: 'Texto historia editorial', type: 'text', rows: 3 }),
    defineField({ name: 'editorialStoryCtaLabel', title: 'Botón historia editorial', type: 'string' }),
    defineField({ name: 'editorialStoryCtaHref', title: 'Ruta historia editorial', type: 'string' }),
    accessibleImageField('editorialStoryImage', 'Imagen historia editorial'),
    defineField({ name: 'workshopSectionEyebrow', title: 'Antetítulo sección taller', type: 'string' }),
    defineField({ name: 'workshopSectionHeadline', title: 'Titular sección taller', type: 'string' }),
    defineField({ name: 'workshopSectionBody', title: 'Descripción sección taller', type: 'text', rows: 3 }),
    defineField({ name: 'communitySectionEyebrow', title: 'Antetítulo sección comunidad', type: 'string' }),
    defineField({ name: 'communitySectionHeadline', title: 'Titular sección comunidad', type: 'string' }),
    defineField({ name: 'communitySectionBody', title: 'Descripción sección comunidad', type: 'text', rows: 3 }),
    provenanceField,
  ],
  preview: {
    select: { title: 'heroHeadline' },
    prepare({ title }) {
      return { title: title || 'Portada (Inicio)', subtitle: 'Documento único' };
    },
  },
});
