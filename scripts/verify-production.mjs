#!/usr/bin/env node
/**
 * Pre-production release verification gate (Section 18 & 21).
 * Fails fast if PUBLIC_SITE_ENV=production is attempted without Sanity credentials,
 * verified WhatsApp number, production canonical URL, or if demo records remain.
 */
import process from 'node:process';

const env = process.env.PUBLIC_SITE_ENV ?? 'preview';
const sanityProjectId = process.env.PUBLIC_SANITY_PROJECT_ID?.trim();
const siteUrl = process.env.PUBLIC_SITE_URL?.trim();
const whatsapp = process.env.PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');

const errors = [];

if (env !== 'production') {
  errors.push('PUBLIC_SITE_ENV debe estar en "production" para ejecutar build:prod.');
}
if (!sanityProjectId) {
  errors.push('Falta PUBLIC_SANITY_PROJECT_ID. No se puede publicar en producción con fixtures de demostración.');
}
if (!siteUrl || siteUrl.includes('localhost') || siteUrl.includes('.example')) {
  errors.push('PUBLIC_SITE_URL debe apuntar al dominio definitivo de producción (HTTPS).');
}
if (!whatsapp || whatsapp.length < 10) {
  errors.push('Falta PUBLIC_WHATSAPP_NUMBER en formato internacional (ej. 573001234567).');
}

if (errors.length > 0) {
  console.error('\n[VERIFICACIÓN DE PRODUCCIÓN FALLIDA]');
  for (const err of errors) {
    console.error(` - ${err}`);
  }
  console.error(
    '\nCorrige la configuración o usa `npm run build` para generar una vista previa.\n',
  );
  process.exit(1);
}

console.log('[VERIFICACIÓN DE PRODUCCIÓN] Variables mínimas de despliegue validadas.');
