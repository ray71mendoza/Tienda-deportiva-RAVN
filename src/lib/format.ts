const copNumberFormatter = new Intl.NumberFormat('es-CO', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/**
 * Formats an integer Colombian Peso amount cleanly (e.g., "$65.000 COP").
 * Never emits misleading decimal digits.
 */
export function formatCop(amount: number, includeCurrencyCode = true): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new RangeError(`Valor monetario COP inválido: ${String(amount)}`);
  }
  const rounded = Math.round(amount);
  const formatted = `$${copNumberFormatter.format(rounded)}`;
  return includeCurrencyCode ? `${formatted} COP` : formatted;
}

/**
 * Normalizes Spanish text for accent- and case-insensitive search matching.
 */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function availabilityLabel(
  status: 'available' | 'soldOut' | 'madeToOrder',
): string {
  switch (status) {
    case 'available':
      return 'Disponible';
    case 'madeToOrder':
      return 'Bajo pedido';
    case 'soldOut':
      return 'Agotado';
  }
}

export function audienceLabel(
  audience: 'unisex' | 'adulto' | 'infantil' | 'mascotas' | 'hinchada',
): string {
  switch (audience) {
    case 'unisex':
      return 'Unisex';
    case 'adulto':
      return 'Adulto';
    case 'infantil':
      return 'Infantil';
    case 'mascotas':
      return 'Mascotas';
    case 'hinchada':
      return 'Tribuna / Parche';
  }
}

export function buildCanonicalUrl(siteUrl: string, pathname: string): string {
  const cleanBase = siteUrl.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (cleanPath === '/') return `${cleanBase}/`;
  return `${cleanBase}${cleanPath.replace(/\/+$/, '')}`;
}
