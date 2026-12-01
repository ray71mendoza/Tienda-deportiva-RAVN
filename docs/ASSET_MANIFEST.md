# Manifiesto de activos y contenido (Asset & Content Manifest)

Este documento clasifica todos los activos visuales y bloques de contenido presentes en la versión 1 de **Tienda Auriverde**, indicando su origen, estado (`aprobado`, `ilustrativo`, `pendiente`) y notas de reemplazo antes de salir a producción.

---

## 1. Identidad visual y marca

| Elemento | Ubicación | Estado | Notas de reemplazo |
| :--- | :--- | :--- | :--- |
| Nombre provisional (“Tienda Auriverde”) | `src/lib/config.ts`, `src/data/fixtures/site.ts`, Sanity `siteSettings` | **Provisional / Pendiente** | Confirmar nombre definitivo y relación con “Rebelión Auriverde” / “Aurinegra del Norte”. Cambiar en un solo lugar (`siteSettings`). |
| Wordmark tipográfico y monograma `TA` | `src/components/Header.astro`, `public/favicon.svg` | **Provisional** | Reemplazar por logotipo oficial autorizado cuando el propietario lo suministre. No se fabricó ningún escudo de barra ni del club Real Cartagena. |
| Paleta auriverde y tokens | `src/styles/tokens.css`, `src/styles/global.css` | **Aprobado (ajustable)** | `#111511`, `#125C36`, `#F2CD24`, `#F7F6F0`, `#565D54` (ajustado desde `#697066` para asegurar contraste AA ≥ 6:1 sobre claro). |
| Tipografías autohospedadas | `@fontsource/barlow-condensed`, `@fontsource-variable/plus-jakarta-sans` | **Aprobado** | Licencias OFL abiertas con soporte completo de tildes y `ñ`. |

---

## 2. Imágenes editoriales y de campaña (`public/images/editorial/`)

Todas las imágenes de esta carpeta son **ilustrativas** (`isIllustrative: true`), generadas específicamente para esta vista previa sin marcas ni escudos de terceros, y etiquetadas como ilustrativas en el entorno preview.

| Archivo | Uso | Tipo | Estado | Reemplazo requerido para producción |
| :--- | :--- | :--- | :--- | :--- |
| `public/images/editorial/hero-tribuna.jpg` | Hero de portada (`/`) | `campaign` (ilustrativa) | **Ilustrativo** | Fotografía editorial real de prendas de la tienda en luz costera de Cartagena. |
| `public/images/editorial/editorial-clima-caribe.jpg` | Bloque historia editorial en portada (`/`) | `campaign` (ilustrativa) | **Ilustrativo** | Fotografía real de colección de tribuna / clima cálido. |
| `public/images/editorial/taller-textil.jpg` | Taller (`/taller`), servicio de venta y `/la-barra` | `illustrative` | **Ilustrativo** | Fotografías reales del taller textil y maquinaria una vez autorizadas. |

---

## 3. Activos de catálogo y servicios (`public/images/catalog/`)

Generados determinísticamente mediante `scripts/generate-catalog-svgs.mjs` (40 archivos SVG sin precios ni texto promocional incrustado).

| Grupo | Cantidad | Rutas | Estado | Reemplazo requerido para producción |
| :--- | :---: | :--- | :--- | :--- |
| Prendas y accesorios demostrativos | 32 | `public/images/catalog/prod-*.svg` y `placeholder-jersey.svg` | **Ilustrativo** | Reemplazar por fotografías reales de cada producto en Sanity CMS (proporción recomendada `4:5`, fondo limpio). |
| Portadas de colecciones | 3 | `cat-tribuna.svg`, `cat-zona-auriverde.svg`, `cat-accesorios.svg` | **Ilustrativo** | Reemplazar por fotografía editorial de cada colección (`4:3`) en Sanity CMS. |
| Gráficos de servicios del taller | 5 | `srv-asesorias.svg`, `srv-dtf.svg`, `srv-sublimacion.svg`, `srv-estampado.svg`, `srv-confeccion.svg` | **Ilustrativo** | Reemplazar por fotografías reales de procesos y trabajos terminados del taller (`4:3`). |

---

## 4. Contenido estructurado y textos

| Bloque de contenido | Fuente actual | Estado | Pendiente del propietario |
| :--- | :--- | :--- | :--- |
| Catálogo de 30 productos demo | `src/data/fixtures/products.ts` | **Demostrativo (`provenance: 'demo'`)** | Inventario real, precios COP aprobados, tallas reales y disponibilidad inicial en Sanity. |
| 6 servicios confirmados del taller | `src/data/fixtures/services.ts` | **Estructura confirmada / texto borrador** | Validar alcance exacto de *Asesorías deportivas* y ejemplos reales; mantener *Bordado* como prospectivo hasta confirmar capacidad. |
| La barra y labor social | `src/data/fixtures/organization.ts` | **Vacío honesto en proyectos (`[]`)** | Historia oficial aprobada, fotografías reales del taller y fichas verificadas de proyectos sociales reales. |
| Guías de tallas | `src/data/fixtures/support.ts` | **Ilustrativo (`isIllustrative: true`)** | Validar medidas reales en centímetros por cada tipo de molde confeccionado. |
| Política de privacidad (`/privacidad`) | `src/data/fixtures/support.ts` | **Borrador (`status: 'draft'`)** | Razón social/responsable, NIT, correo de habeas data y aprobación legal (Ley 1581 de 2012). |
| Envíos y cambios (`/envios-y-cambios`) | `src/data/fixtures/support.ts` | **Borrador (`status: 'draft'`)** | Zonas de entrega en Cartagena, tarifas o modalidades, plazos y condiciones reales de cambio. |
| Contacto (WhatsApp, email, dirección, horarios, redes) | `src/data/fixtures/site.ts` / `.env` | **Pendiente (oculto si falta)** | Suministrar número WhatsApp oficial, correo de atención, redes verificadas y dirección/horarios si aplican. |
