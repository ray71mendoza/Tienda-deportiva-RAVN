# Tienda Auriverde — Plataforma de indumentaria y taller textil (Cartagena de Indias)

Primera versión funcional de la tienda de indumentaria futbolera, accesorios de tribuna y taller de personalización textil en **Cartagena de Indias, Colombia**, construida con **Astro + React + TypeScript + Tailwind CSS v4 + Sanity CMS + Cloudflare Pages / Functions**.

> **Estado actual:** Entorno de **vista previa demostrativa** con marca provisional configurable (*Tienda Auriverde*), 30 referencias demostrativas y datos locales determinísticos cuando Sanity CMS no está configurado. Los precios, existencias e imágenes ilustrativas no representan información comercial final aprobada.

---

## 1. Arquitectura y versiones seleccionadas

- **Runtime:** Node.js `>=20.19.0` (probado en Node `v24.18.1`) y **npm** como único gestor de paquetes con `package-lock.json` versionado.
- **Frontend estático:** Astro `^7.4.13` (`output: 'static'`, rutas prerenderizadas e indexables para productos, categorías, colecciones, servicios y páginas editoriales).
- **Islas interactivas:** React `^19.3.1` (`@astrojs/react ^7.1.9`) únicamente donde se requiere estado compartido:
  - Explorador de catálogo con búsqueda, filtros, ordenamiento, paginación y estado en URL (`CatalogExplorer`).
  - Galería ampliable y selector de matriz real de variantes (`ProductGallery`, `ProductPurchasePanel`).
  - Lista de pedido persistente en `localStorage` con sincronización entre encabezado, cajón lateral y `/carrito` (`HeaderCartTrigger`, `CartDrawer`, `CartPageView`).
  - Formulario guiado de cotización textil / asesoría deportiva (`GuidedQuoteForm`).
  - Formulario de contacto por correo (`ContactForm`).
- **Estilos:** Tailwind CSS v4 (`tailwindcss ^4.3.5`, `@tailwindcss/vite ^4.3.5`) + tokens centralizados en `src/styles/tokens.css` y tipografías autohospedadas (`@fontsource/barlow-condensed`, `@fontsource-variable/plus-jakarta-sans`).
- **CMS:** Sanity Studio `^6.25.0` en el workspace `studio/`, localizado al español con `@sanity/locale-es-es`, esquemas en español y cliente de lectura publicada (`@sanity/client ^8.17.0`, `@sanity/image-url ^2.2.0`).
- **Endpoint de contacto:** Cloudflare Pages Function aislada en `functions/api/contact.ts` con validación en servidor, honeypot, control de origen/CORS, límite de tasa durable mediante Cloudflare KV (cuando se vincula), verificación opcional Turnstile y adaptador de envío de correo (Resend por defecto).

---

## 2. Estructura del repositorio

```text
.
├── astro.config.mjs            # Configuración Astro estática + Tailwind v4 + React + Sitemap
├── wrangler.toml               # Configuración base para Cloudflare Pages y Pages Functions
├── .env.example                # Plantilla de variables públicas vs. secretos de servidor
├── functions/
│   └── api/contact.ts          # Endpoint protegido POST /api/contact (Cloudflare Pages Functions)
├── public/
│   └── images/
│       ├── catalog/            # 40 ilustraciones SVG coherentes de referencias y servicios
│       └── editorial/          # 3 imágenes editoriales ilustrativas (clima Caribe / taller)
├── scripts/
│   ├── generate-catalog-svgs.mjs
│   └── verify-production.mjs   # Bloqueo pre-producción contra contenido demo o config incompleta
├── src/
│   ├── components/             # Componentes presentacionales Astro reutilizables
│   ├── data/
│   │   ├── content-source.ts   # Capa unificada de acceso a contenido (Sanity o fixtures)
│   │   ├── sanity-client.ts    # Consultas GROQ publicadas y normalización de imágenes
│   │   └── fixtures/           # 30 productos demo, colecciones, servicios, FAQs y borradores
│   ├── domain/types.ts         # Contratos TypeScript estrictos compartidos
│   ├── features/               # Islas React (catalog, product, cart, quotes, contact)
│   ├── layouts/BaseLayout.astro
│   ├── lib/                    # Reglas de negocio puras (variantes, precios COP, carrito, WhatsApp, filtros, SEO)
│   ├── pages/                  # Rutas públicas Astro
│   └── styles/                 # Tokens de marca y estilos globales
├── studio/                     # Workspace Sanity Studio (esquemas en español + seed seguro)
│   ├── sanity.config.ts
│   ├── schemas/
│   └── seed/import-demo.mjs
├── tests/                      # Pruebas enfocadas de flujos de negocio (Vitest)
└── docs/
    ├── GUIA_EQUIPO_SANITY.md   # Guía en español para el equipo administrador
    └── ASSET_MANIFEST.md       # Manifiesto de activos (aprobado / ilustrativo / pendiente)
```

---

## 3. Instalación y desarrollo local

1. **Instalar dependencias** (raíz + workspace `studio`):

```bash
npm install
```

2. **Configurar variables locales** (opcional para vista previa; el sitio funciona sin credenciales usando fixtures locales):

```bash
cp .env.example .env
```

3. **Iniciar el servidor de desarrollo de Astro:**

```bash
npm run dev
```

El sitio queda disponible en `http://localhost:4321`.

4. **Iniciar Sanity Studio localmente** (requiere `SANITY_STUDIO_PROJECT_ID` y `SANITY_STUDIO_DATASET` en `.env`):

```bash
npm run studio:dev
```

5. **Ejecutar verificaciones y compilación:**

```bash
npm run typecheck         # TypeScript estricto en src/, functions/ y tests/
npm run check             # Verificación de plantillas Astro
npm test                  # Pruebas unitarias de variantes, carrito, filtros, WhatsApp, contacto y guardas
npm run build             # Compilación estática en dist/
npm run studio:build      # Compilación de Sanity Studio en studio/dist/
```

---

## 4. Seed seguro de demostración en Sanity

El script `studio/seed/import-demo.mjs` importa un conjunto inicial marcado explícitamente con `provenance: "demo"` e IDs con prefijo `demo-*` para **no sobrescribir documentos reales**:

```bash
# Validar estructura sin enviar cambios ni requerir credenciales:
node studio/seed/import-demo.mjs --dry-run

# Importar a un dataset staging/dev (requiere SANITY_STUDIO_PROJECT_ID y SANITY_WRITE_TOKEN):
SANITY_STUDIO_DATASET=staging npm run studio:seed

# Eliminar únicamente los documentos demo-* importados:
SANITY_STUDIO_DATASET=staging node studio/seed/import-demo.mjs --clean-demo
```

Por seguridad, el script **rechaza ejecutarse sobre el dataset `production`** a menos que se establezca explícitamente `ALLOW_DEMO_SEED_ON_PRODUCTION=true`.

---

## 5. Flujo de publicación (Sanity → Cloudflare Pages)

Al ser un sitio estático prerenderizado, **los cambios publicados en Sanity Studio no aparecen al instante**: se reflejan una vez concluye una compilación y despliegue exitosos (típicamente 1–3 minutos). Por esta arquitectura **nunca se promete inventario en tiempo real**.

### Pasos para conectar publicación automática en producción

1. En **Cloudflare Pages**, conecta el repositorio GitHub:
   - Comando de compilación: `npm run build:prod`
   - Directorio de salida: `dist`
   - Variables de entorno públicas: `PUBLIC_SITE_ENV=production`, `PUBLIC_SITE_URL`, `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET=production`, `PUBLIC_WHATSAPP_NUMBER`.
   - Secretos (solo servidor / Functions): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `CONTACT_ALLOWED_ORIGINS`, opcionalmente `TURNSTILE_SECRET_KEY` y `SANITY_READ_TOKEN` (solo si el dataset es privado).
   - Vincula un namespace de Cloudflare KV como `CONTACT_RATE_LIMIT` para límite de tasa distribuido real en `/api/contact`.
2. Crea un **Deploy Hook** en Cloudflare Pages y guárdalo únicamente en los secretos de Sanity Webhook o de GitHub Actions (`CF_PAGES_DEPLOY_HOOK_URL`). **Nunca guardes URLs de deploy hook ni tokens en documentos públicos del CMS.**
3. En **Sanity Manage → API → Webhooks**, crea un webhook al publicar/eliminar documentos en `production` que dispare el Deploy Hook de Cloudflare Pages (o el `repository_dispatch` `sanity-content-published` en `.github/workflows/ci-and-deploy.yml`).
4. Configura **CORS Origins** en Sanity Manage para el dominio de Studio y el dominio de producción (sin habilitar escritura pública).

### Validación local del endpoint `/api/contact`

El comando `npm run dev` sirve solo el sitio estático Astro. Para probar localmente la Cloudflare Pages Function `/api/contact` sin enviar correos reales:

```bash
npm run build
npx wrangler pages dev ./dist
```

Con `CONTACT_DEV_DRY_RUN=true` y `PUBLIC_SITE_ENV=preview`, el endpoint valida el formulario completo y devuelve una respuesta honesta de simulación local (`mode: "dev_dry_run"`). En `PUBLIC_SITE_ENV=production`, el modo `dry_run` queda deshabilitado automáticamente.

---

## 6. Lista de requisitos antes de salir a producción

El comando `npm run build:prod` (`scripts/verify-production.mjs` + `assertProductionReadiness`) bloquea la salida a producción hasta completar:

1. **Identidad definitiva:** Confirmar el nombre oficial de la tienda y desactivar `isProvisionalBrand` en `siteSettings` (revisando “Rebelión Auriverde” / “Aurinegra del Norte” y textos aprobados).
2. **Activos autorizados:** Reemplazar wordmark provisional e imágenes ilustrativas por logotipos y fotografías reales del catálogo y del taller.
3. **Catálogo verificado:** Cargar productos reales en Sanity con `provenance: "verified"`, precios COP aprobados y tallajes reales.
4. **WhatsApp oficial:** Configurar `PUBLIC_WHATSAPP_NUMBER` / `siteSettings.whatsappNumber` verificado.
5. **Alcance exacto de servicios:** Confirmar descripciones finales (especialmente *Asesorías deportivas*) y habilitar *Bordado* solo cuando exista capacidad confirmada.
6. **Historia y labor social reales:** Cargar historia verificada de la organización y proyectos sociales reales (con fotos reales).
7. **Políticas legales y comerciales aprobadas:** Revisar y marcar como `status: "approved"` las páginas `/privacidad` (Ley 1581 de 2012) y `/envios-y-cambios` (zonas, tarifas y reglas de cambio).
8. **Credenciales externas:** Configurar proyecto Sanity, dominio HTTPS, Resend (u otro proveedor de correo), KV de Cloudflare y webhook de publicación.
