import { describe, expect, it } from 'vitest';
import {
  buildCartWhatsAppPayload,
  buildSportsAdvisoryWhatsAppPayload,
  buildTextileQuoteWhatsAppPayload,
} from '@/lib/whatsapp';

describe('WhatsApp message builder & URL encoding', () => {
  it('encodes accents, ñ, ampersands, line breaks, canonical links, and COP subtotal accurately', () => {
    const payload = buildCartWhatsAppPayload({
      items: [
        {
          lineKey: 'k1',
          productId: 'p1',
          productSlug: 'panoleta-mascota-auriverde',
          productName: 'Pañoleta & Camiseta Edición Tribuna',
          variantId: 'v1',
          sku: 'TA-1',
          size: 'M',
          color: 'Verde & Amarillo',
          unitPriceCop: 65000,
          quantity: 2,
          availability: 'available',
          imageUrl: '',
          imageAlt: '',
        },
      ],
      siteUrl: 'https://tienda.ejemplo.co',
      whatsappNumber: '573001112233',
    });

    expect(payload.isConfigured).toBe(true);
    expect(payload.url).toContain('https://wa.me/573001112233?text=');
    // Ampersand in text must be encoded as %26 so it does not break URL query params
    expect(payload.url).toContain('%26');
    expect(payload.url).toContain('%0A');

    const decoded = decodeURIComponent(payload.url!.split('?text=')[1]!);
    expect(decoded).toContain('Pañoleta & Camiseta Edición Tribuna');
    expect(decoded).toContain('Valor unitario publicado: $65.000 COP');
    expect(decoded).toContain('Subtotal estimado de productos: $130.000 COP.');
    expect(decoded).toContain(
      'Enlace: https://tienda.ejemplo.co/productos/panoleta-mascota-auriverde',
    );
    expect(decoded).toContain(
      'Quedo pendiente de confirmar disponibilidad, envío y forma de pago.',
    );
  });

  it('provides copyable preview message and null URL when WhatsApp number is unconfigured', () => {
    const payload = buildCartWhatsAppPayload({
      items: [
        {
          lineKey: 'k1',
          productId: 'p1',
          productSlug: 'llavero-textil-auriverde',
          productName: 'Llavero textil cinta Auriverde',
          variantId: 'v1',
          sku: 'TA-LLAV-01',
          size: 'Única',
          color: 'Auriverde',
          unitPriceCop: 14000,
          quantity: 1,
          availability: 'available',
          imageUrl: '',
          imageAlt: '',
        },
      ],
      siteUrl: 'http://localhost:4321',
      whatsappNumber: undefined,
    });

    expect(payload.isConfigured).toBe(false);
    expect(payload.url).toBeNull();
    expect(payload.message).toContain('$14.000 COP');
  });

  it('builds structured textile quote and sports advisory messages without invented prices', () => {
    const textile = buildTextileQuoteWhatsAppPayload({
      serviceLabel: 'Sublimación',
      garmentType: 'Uniformes de microfútbol',
      quantity: '14 juegos',
      sizesNote: '4 S, 6 M, 4 L',
      colorsAndPersonalization: 'Verde estadio con numeración amarilla',
      hasArtwork: 'si',
      desiredDate: '2026-12-20',
      whatsappNumber: '573001112233',
    });

    expect(textile.message).toContain('Servicio o técnica: Sublimación');
    expect(textile.message).toContain('lo envío por este chat');
    expect(textile.message).not.toMatch(/\$\d/);

    const advisory = buildSportsAdvisoryWhatsAppPayload({
      groupType: 'Equipo barrial Manga',
      topic: 'Orientación para torneo recreativo',
      whatsappNumber: '573001112233',
    });

    expect(advisory.message).toContain('Asesorías deportivas');
    expect(advisory.message).toContain('Equipo barrial Manga');
  });
});
