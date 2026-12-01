import {
  CONTACT_LIMITS,
  validateContactSubmission,
} from '../../src/lib/contact-schema';

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ): Promise<void>;
}

export interface ContactFunctionEnv {
  PUBLIC_SITE_ENV?: string;
  CONTACT_ALLOWED_ORIGINS?: string;
  CONTACT_DEV_DRY_RUN?: string;
  CONTACT_EMAIL_PROVIDER?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_RATE_LIMIT?: KVNamespaceLike;
}

export interface EmailMessagePayload {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface EmailDeliveryAdapter {
  send(message: EmailMessagePayload): Promise<{ ok: boolean; error?: string }>;
}

function createResendAdapter(apiKey: string): EmailDeliveryAdapter {
  return {
    async send(message) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: message.from,
          to: [message.to],
          reply_to: message.replyTo,
          subject: message.subject,
          text: message.text,
        }),
      });
      if (!response.ok) {
        return {
          ok: false,
          error: `Proveedor de correo respondió HTTP ${response.status}.`,
        };
      }
      return { ok: true };
    },
  };
}

function parseAllowedOrigins(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

function buildCorsHeaders(origin: string | null, allowed: string[]): Headers {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  });
  if (origin && (allowed.length === 0 || allowed.includes(origin))) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }
  return headers;
}

async function checkDurableRateLimit(
  kv: KVNamespaceLike | undefined,
  clientIp: string,
): Promise<{ allowed: boolean }> {
  // Durable distributed rate limiting requires Cloudflare KV (or Durable Objects / WAF).
  // When KV is unbound locally, do not pretend an in-memory map provides distributed limits.
  if (!kv) return { allowed: true };

  const bucketKey = `contact_rl:${clientIp}:${Math.floor(Date.now() / 600000)}`;
  const rawCount = await kv.get(bucketKey);
  const current = rawCount ? Number.parseInt(rawCount, 10) : 0;
  if (Number.isFinite(current) && current >= 5) {
    return { allowed: false };
  }
  await kv.put(bucketKey, String((Number.isFinite(current) ? current : 0) + 1), {
    expirationTtl: 660,
  });
  return { allowed: true };
}

async function verifyTurnstile(
  secret: string,
  token: string,
  remoteIp: string,
): Promise<boolean> {
  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);
  formData.append('remoteip', remoteIp);

  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: formData,
    },
  );
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

export async function handleContactRequest(
  request: Request,
  env: ContactFunctionEnv,
  customAdapter?: EmailDeliveryAdapter,
): Promise<Response> {
  const origin = request.headers.get('Origin')?.replace(/\/+$/, '') ?? null;
  const allowedOrigins = parseAllowedOrigins(env.CONTACT_ALLOWED_ORIGINS);
  const headers = buildCorsHeaders(origin, allowedOrigins);

  if (request.method === 'OPTIONS') {
    if (origin && allowedOrigins.length > 0 && !allowedOrigins.includes(origin)) {
      return new Response(JSON.stringify({ ok: false, message: 'Origen no autorizado.' }), {
        status: 403,
        headers,
      });
    }
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== 'POST') {
    return new Response(
      JSON.stringify({ ok: false, message: 'Método no permitido.' }),
      { status: 405, headers },
    );
  }

  // Origin check complements spam/rate controls
  if (origin && allowedOrigins.length > 0 && !allowedOrigins.includes(origin)) {
    return new Response(
      JSON.stringify({ ok: false, message: 'Origen de solicitud no permitido.' }),
      { status: 403, headers },
    );
  }

  // Bounded body size
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > CONTACT_LIMITS.maxBodyBytes) {
    return new Response(
      JSON.stringify({
        ok: false,
        message: 'El tamaño de la solicitud supera el límite permitido.',
      }),
      { status: 413, headers },
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return new Response(
      JSON.stringify({ ok: false, message: 'Cuerpo JSON inválido.' }),
      { status: 400, headers },
    );
  }

  const validation = validateContactSubmission(parsedBody);
  if (!validation.ok || !validation.sanitized) {
    return new Response(
      JSON.stringify({
        ok: false,
        message: 'Revisa los campos marcados antes de enviar.',
        errors: validation.errors,
      }),
      { status: 400, headers },
    );
  }

  const clientIp =
    request.headers.get('CF-Connecting-IP') ??
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ??
    'unknown';

  const rateResult = await checkDurableRateLimit(env.CONTACT_RATE_LIMIT, clientIp);
  if (!rateResult.allowed) {
    return new Response(
      JSON.stringify({
        ok: false,
        message:
          'Recibimos demasiadas solicitudes recientes desde esta conexión. Intenta nuevamente en unos minutos o escríbenos por WhatsApp.',
      }),
      { status: 429, headers },
    );
  }

  // Optional Turnstile verification in production
  if (env.TURNSTILE_SECRET_KEY) {
    const token =
      typeof (parsedBody as Record<string, unknown>).turnstileToken === 'string'
        ? ((parsedBody as Record<string, unknown>).turnstileToken as string)
        : '';
    if (!token) {
      return new Response(
        JSON.stringify({
          ok: false,
          message: 'Falta verificación antispam para completar el envío.',
        }),
        { status: 400, headers },
      );
    }
    const verified = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      token,
      clientIp,
    );
    if (!verified) {
      return new Response(
        JSON.stringify({
          ok: false,
          message: 'La verificación antispam no fue válida. Intenta nuevamente.',
        }),
        { status: 403, headers },
      );
    }
  }

  // Explicit local development dry-run path (blocked in production!)
  const isProduction = env.PUBLIC_SITE_ENV === 'production';
  if (env.CONTACT_DEV_DRY_RUN === 'true' && !isProduction) {
    return new Response(
      JSON.stringify({
        ok: true,
        mode: 'dev_dry_run',
        message:
          'Validación exitosa en modo de desarrollo local (no se envió correo real). Configura las credenciales de correo para entregas en producción.',
      }),
      { status: 200, headers },
    );
  }

  const toEmail = env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = env.CONTACT_FROM_EMAIL?.trim();
  const apiKey = env.RESEND_API_KEY?.trim();

  if (!customAdapter && (!toEmail || !fromEmail || !apiKey)) {
    return new Response(
      JSON.stringify({
        ok: false,
        message:
          'El envío de correo electrónico no está habilitado todavía en este servidor. Comunícate directamente por WhatsApp.',
      }),
      { status: 503, headers },
    );
  }

  const adapter = customAdapter ?? createResendAdapter(apiKey!);
  const { name, email, phone, subject, message } = validation.sanitized;

  const textBody = [
    'Nueva consulta desde el formulario de contacto web:',
    '',
    `Nombre: ${name}`,
    `Correo de respuesta: ${email}`,
    ...(phone ? [`Teléfono: ${phone}`] : []),
    `Asunto: ${subject}`,
    '',
    'Mensaje:',
    message,
  ].join('\n');

  const delivery = await adapter.send({
    to: toEmail ?? 'configured@example.invalid',
    from: fromEmail ?? 'noreply@example.invalid',
    replyTo: email,
    subject: `[Contacto Web] ${subject}`,
    text: textBody,
  });

  if (!delivery.ok) {
    // Log error category only; never log customer personal data or message contents
    console.error('[contact-api] Delivery provider failure');
    return new Response(
      JSON.stringify({
        ok: false,
        message:
          'No fue posible entregar tu mensaje en este momento. Intenta más tarde o escríbenos por WhatsApp.',
      }),
      { status: 502, headers },
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      mode: 'delivered',
      message:
        'Tu mensaje fue enviado correctamente. Te responderemos al correo electrónico registrado.',
    }),
    { status: 200, headers },
  );
}

export async function onRequest(context: {
  request: Request;
  env: ContactFunctionEnv;
}): Promise<Response> {
  return handleContactRequest(context.request, context.env);
}
