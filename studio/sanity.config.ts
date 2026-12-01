import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { esESLocale } from '@sanity/locale-es-es';
import { schemaTypes } from './schemas';

const SINGLETON_TYPES = new Set(['siteSettings', 'homePage', 'organizationPage']);

function deskStructure(S: StructureBuilder) {
  return S.list()
    .title('Panel de contenidos')
    .items([
      S.listItem()
        .title('Tienda')
        .child(
          S.list()
            .title('Tienda')
            .items([
              S.documentTypeListItem('product').title('Productos'),
              S.documentTypeListItem('collection').title('Colecciones'),
              S.documentTypeListItem('category').title('Categorías de prendas'),
              S.documentTypeListItem('sizeGuide').title('Guías de tallas'),
            ]),
        ),
      S.listItem()
        .title('Taller')
        .child(
          S.list()
            .title('Taller y servicios')
            .items([
              S.documentTypeListItem('service').title('Servicios del taller'),
            ]),
        ),
      S.listItem()
        .title('La barra y proyectos')
        .child(
          S.list()
            .title('La barra y labor social')
            .items([
              S.listItem()
                .title('Página institucional (La barra)')
                .id('organizationPage')
                .child(
                  S.document()
                    .schemaType('organizationPage')
                    .documentId('organizationPage'),
                ),
              S.documentTypeListItem('socialProject').title(
                'Proyectos de labor social',
              ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title('Configuración')
        .child(
          S.list()
            .title('Configuración y páginas base')
            .items([
              S.listItem()
                .title('Configuración general del sitio')
                .id('siteSettings')
                .child(
                  S.document()
                    .schemaType('siteSettings')
                    .documentId('siteSettings'),
                ),
              S.listItem()
                .title('Portada (Inicio)')
                .id('homePage')
                .child(
                  S.document()
                    .schemaType('homePage')
                    .documentId('homePage'),
                ),
              S.documentTypeListItem('faq').title('Preguntas frecuentes'),
              S.documentTypeListItem('policyPage').title(
                'Páginas informativas y políticas',
              ),
            ]),
        ),
    ]);
}

export default defineConfig({
  name: 'tienda-auriverde-studio',
  title: 'Tienda Auriverde — Gestor de contenidos',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'placeholder-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool({ defaultApiVersion: '2025-02-01' }),
    esESLocale({ title: 'Español' }),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) =>
      prev.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
  },
});
