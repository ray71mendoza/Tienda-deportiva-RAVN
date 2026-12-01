import type { CartItem } from '@/domain/types';
import { buildCanonicalUrl, formatCop } from './format';
import { calculateCartSubtotalCop } from './pricing';

export const WHATSAPP_MAX_SAFE_URL_LENGTH = 3600;

export interface WhatsAppPayload {
  message: string;
  url: string | null;
  isConfigured: boolean;
  exceedsRecommendedUrlLength: boolean;
}

export function buildWhatsAppUrl(
  phoneNumber: string | undefined,
  message: string,
): WhatsAppPayload {
  const cleanPhone = phoneNumber?.replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length < 10) {
    return {
      message,
      url: null,
      isConfigured: false,
      exceedsRecommendedUrlLength: false,
    };
  }
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${cleanPhone}?text=${encoded}`;
  return {
    message,
    url,
    isConfigured: true,
    exceedsRecommendedUrlLength: url.length > WHATSAPP_MAX_SAFE_URL_LENGTH,
  };
}

export interface OrderWhatsAppInput {
  items: CartItem[];
  siteUrl: string;
  whatsappNumber?: string;
  customerNote?: string;
  isDemoPreview?: boolean;
}

export function buildCartWhatsAppPayload(
  input: OrderWhatsAppInput,
): WhatsAppPayload {
  const orderable = input.items.filter((i) => i.availability !== 'soldOut');
  const subtotal = calculateCartSubtotalCop(orderable);

  const lines: string[] = [
    'Hola, quiero consultar disponibilidad y coordinar este pedido:',
    '',
  ];

  orderable.forEach((item, index) => {
    const productUrl = buildCanonicalUrl(
      input.siteUrl,
      `/productos/${item.productSlug}`,
    );
    const modeTag =
      item.availability === 'madeToOrder' ? ' (Bajo pedido)' : '';
    lines.push(`${index + 1}. ${item.productName}${modeTag}`);
    lines.push(
      `Talla: ${item.size} · Color: ${item.color} · Cantidad: ${item.quantity}`,
    );
    lines.push(`Valor unitario publicado: ${formatCop(item.unitPriceCop)}`);
    if (item.customizationNote) {
      lines.push(`Nota de personalización: ${item.customizationNote}`);
    }
    lines.push(`Enlace: ${productUrl}`);
    lines.push('');
  });

  lines.push(`Subtotal estimado de productos: ${formatCop(subtotal)}.`);

  if (input.customerNote && input.customerNote.trim().length > 0) {
    lines.push(`Comentario adicional: ${input.customerNote.trim()}`);
  }

  lines.push(
    'Quedo pendiente de confirmar disponibilidad, envío y forma de pago.',
  );

  if (input.isDemoPreview) {
    lines.push('(Consulta generada desde el entorno de vista previa).');
  }

  return buildWhatsAppUrl(input.whatsappNumber, lines.join('\n'));
}

export interface SingleProductWhatsAppInput {
  productName: string;
  productSlug: string;
  size: string;
  color: string;
  quantity: number;
  unitPriceCop: number | null;
  availability: 'available' | 'madeToOrder' | 'soldOut';
  siteUrl: string;
  whatsappNumber?: string;
  isDemoPreview?: boolean;
}

export function buildSingleProductWhatsAppPayload(
  input: SingleProductWhatsAppInput,
): WhatsAppPayload {
  const productUrl = buildCanonicalUrl(
    input.siteUrl,
    `/productos/${input.productSlug}`,
  );

  if (input.availability === 'soldOut') {
    const msg = [
      'Hola, quiero consultar si volverá a estar disponible esta referencia:',
      '',
      `${input.productName}`,
      `Talla: ${input.size} · Color: ${input.color}`,
      `Enlace: ${productUrl}`,
      '',
      'Gracias, quedo atento a su respuesta.',
    ].join('\n');
    return buildWhatsAppUrl(input.whatsappNumber, msg);
  }

  if (input.unitPriceCop === null) {
    const msg = [
      'Hola, quiero solicitar una cotización para este artículo:',
      '',
      `${input.productName}`,
      `Referencia / opción: ${input.color} · ${input.size} · Cantidad aproximada: ${input.quantity}`,
      `Enlace: ${productUrl}`,
      '',
      'Quedo pendiente de confirmar especificaciones, tiempo de elaboración y valor.',
    ].join('\n');
    return buildWhatsAppUrl(input.whatsappNumber, msg);
  }

  return buildCartWhatsAppPayload({
    items: [
      {
        lineKey: 'single',
        productId: 'single',
        productSlug: input.productSlug,
        productName: input.productName,
        variantId: 'single',
        sku: 'single',
        size: input.size,
        color: input.color,
        unitPriceCop: input.unitPriceCop,
        quantity: input.quantity,
        availability: input.availability,
        imageUrl: '',
        imageAlt: input.productName,
      },
    ],
    siteUrl: input.siteUrl,
    whatsappNumber: input.whatsappNumber,
    isDemoPreview: input.isDemoPreview,
  });
}

export interface TextileQuoteInput {
  serviceLabel: string;
  garmentType: string;
  quantity: string;
  sizesNote: string;
  colorsAndPersonalization: string;
  hasArtwork: 'si' | 'no' | 'en-proceso';
  desiredDate?: string;
  notes?: string;
  referenceUrl?: string;
  whatsappNumber?: string;
}

export function buildTextileQuoteWhatsAppPayload(
  input: TextileQuoteInput,
): WhatsAppPayload {
  const artworkLabel =
    input.hasArtwork === 'si'
      ? 'Sí, tengo el arte/diseño listo (lo envío por este chat)'
      : input.hasArtwork === 'en-proceso'
        ? 'Tengo una idea o borrador y necesito apoyo para ajustarlo'
        : 'No tengo arte todavía, requiero orientación';

  const lines: string[] = [
    'Hola, quiero solicitar una cotización con el taller textil:',
    '',
    `• Servicio o técnica: ${input.serviceLabel}`,
    `• Prenda o artículo: ${input.garmentType}`,
    `• Cantidad aproximada: ${input.quantity}`,
  ];

  if (input.sizesNote.trim()) {
    lines.push(`• Tallas o distribución: ${input.sizesNote.trim()}`);
  }
  if (input.colorsAndPersonalization.trim()) {
    lines.push(
      `• Colores y personalización: ${input.colorsAndPersonalization.trim()}`,
    );
  }
  lines.push(`• Arte / diseño: ${artworkLabel}`);

  if (input.desiredDate && input.desiredDate.trim()) {
    lines.push(
      `• Fecha deseada (sujeta a disponibilidad del taller): ${input.desiredDate.trim()}`,
    );
  }
  if (input.referenceUrl && input.referenceUrl.trim()) {
    lines.push(`• Enlace de referencia: ${input.referenceUrl.trim()}`);
  }
  if (input.notes && input.notes.trim()) {
    lines.push(`• Detalles adicionales: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(
    'Quedo pendiente de recibir orientación sobre viabilidad, tiempos y cotización.',
  );

  return buildWhatsAppUrl(input.whatsappNumber, lines.join('\n'));
}

export interface SportsAdvisoryInput {
  groupType: string;
  topic: string;
  preferredPeriod?: string;
  notes?: string;
  whatsappNumber?: string;
}

export function buildSportsAdvisoryWhatsAppPayload(
  input: SportsAdvisoryInput,
): WhatsAppPayload {
  const lines: string[] = [
    'Hola, quiero solicitar información sobre el servicio de Asesorías deportivas:',
    '',
    `• Perfil o grupo: ${input.groupType}`,
    `• Tema de consulta: ${input.topic}`,
  ];

  if (input.preferredPeriod && input.preferredPeriod.trim()) {
    lines.push(`• Fecha o momento estimado: ${input.preferredPeriod.trim()}`);
  }
  if (input.notes && input.notes.trim()) {
    lines.push(`• Contexto adicional: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push(
    'Quedo pendiente para conocer el alcance del servicio y coordinar una conversación.',
  );

  return buildWhatsAppUrl(input.whatsappNumber, lines.join('\n'));
}
