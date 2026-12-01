export interface ContactFormSubmission {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  privacyAccepted: boolean;
  /** Honeypot field — must stay empty */
  website?: string;
  /** Optional Cloudflare Turnstile response token */
  turnstileToken?: string;
}

export interface ContactValidationResult {
  ok: boolean;
  errors: Partial<Record<keyof ContactFormSubmission | 'form', string>>;
  sanitized?: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    privacyAccepted: true;
  };
}

export const CONTACT_LIMITS = {
  maxName: 100,
  maxEmail: 160,
  maxPhone: 30,
  maxSubject: 140,
  minMessage: 12,
  maxMessage: 2000,
  maxBodyBytes: 12000,
} as const;

const SIMPLE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

export function validateContactSubmission(
  raw: unknown,
): ContactValidationResult {
  if (!raw || typeof raw !== 'object') {
    return {
      ok: false,
      errors: { form: 'La solicitud enviada no tiene un formato válido.' },
    };
  }

  const input = raw as Record<string, unknown>;
  const errors: ContactValidationResult['errors'] = {};

  // Honeypot trap
  if (typeof input.website === 'string' && input.website.trim().length > 0) {
    return {
      ok: false,
      errors: { form: 'No fue posible procesar la solicitud.' },
    };
  }

  const name = cleanSingleLine(input.name, CONTACT_LIMITS.maxName);
  const email = cleanSingleLine(input.email, CONTACT_LIMITS.maxEmail).toLowerCase();
  const phone = cleanSingleLine(input.phone, CONTACT_LIMITS.maxPhone);
  const subject = cleanSingleLine(input.subject, CONTACT_LIMITS.maxSubject);
  const message = cleanMultiLine(input.message, CONTACT_LIMITS.maxMessage);
  const privacyAccepted = input.privacyAccepted === true;

  if (name.length < 2) {
    errors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }
  if (!email || !SIMPLE_EMAIL_REGEX.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido para poder responderte.';
  }
  if (phone && !/^[0-9+\s()-]{7,30}$/.test(phone)) {
    errors.phone = 'El teléfono contiene caracteres no válidos.';
  }
  if (subject.length < 3) {
    errors.subject = 'Indica un asunto claro para tu consulta.';
  }
  if (message.length < CONTACT_LIMITS.minMessage) {
    errors.message = `Cuéntanos un poco más en tu mensaje (mínimo ${CONTACT_LIMITS.minMessage} caracteres).`;
  }
  if (typeof input.message === 'string' && input.message.trim().length > CONTACT_LIMITS.maxMessage) {
    errors.message = `El mensaje supera el máximo permitido de ${CONTACT_LIMITS.maxMessage} caracteres.`;
  }
  if (!privacyAccepted) {
    errors.privacyAccepted =
      'Debes aceptar el aviso de tratamiento de datos para enviar tu mensaje.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    sanitized: {
      name,
      email,
      phone,
      subject,
      message,
      privacyAccepted: true,
    },
  };
}
