import { describe, expect, it } from 'vitest';
import {
  handleContactRequest,
  type EmailDeliveryAdapter,
  type EmailMessagePayload,
} from '../functions/api/contact';

function buildJsonRequest(
  body: unknown,
  origin = 'http://localhost:4321',
): Request {
  return new Request('http://localhost:8788/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: origin,
    },
    body: JSON.stringify(body),
  });
}

const validPayload = {
  name: 'Camilo Mendoza',
  email: 'camilo@ejemplo.co',
  phone: '3001234567',
  subject: 'Consulta uniformes barrio',
  message: 'Hola, quisiera información sobre uniformes sublimados para 12 jugadores.',
  privacyAccepted: true,
  website: '',
};

describe('Protected Cloudflare Pages contact endpoint', () => {
  it('rejects invalid input and honeypot submissions with HTTP 400', async () => {
    const resInvalid = await handleContactRequest(
      buildJsonRequest({ ...validPayload, email: 'correo-malo', message: 'corto' }),
      { CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321' },
    );
    expect(resInvalid.status).toBe(400);

    const resBot = await handleContactRequest(
      buildJsonRequest({ ...validPayload, website: 'https://spam.example' }),
      { CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321' },
    );
    expect(resBot.status).toBe(400);
  });

  it('rejects disallowed origins with HTTP 403', async () => {
    const res = await handleContactRequest(
      buildJsonRequest(validPayload, 'https://malicious.example'),
      { CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321' },
    );
    expect(res.status).toBe(403);
  });

  it('supports explicit local dev dry-run without sending real email, and blocks dry-run in production', async () => {
    const devRes = await handleContactRequest(buildJsonRequest(validPayload), {
      PUBLIC_SITE_ENV: 'preview',
      CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321',
      CONTACT_DEV_DRY_RUN: 'true',
    });
    expect(devRes.status).toBe(200);
    const devJson = (await devRes.json()) as { ok: boolean; mode: string };
    expect(devJson.ok).toBe(true);
    expect(devJson.mode).toBe('dev_dry_run');

    // In production, dry-run must NOT fake success; missing email credentials return 503
    const prodRes = await handleContactRequest(buildJsonRequest(validPayload), {
      PUBLIC_SITE_ENV: 'production',
      CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321',
      CONTACT_DEV_DRY_RUN: 'true',
    });
    expect(prodRes.status).toBe(503);
  });

  it('delivers through the email adapter when configured without sending real email in tests', async () => {
    const sent: EmailMessagePayload[] = [];
    const mockAdapter: EmailDeliveryAdapter = {
      async send(msg) {
        sent.push(msg);
        return { ok: true };
      },
    };

    const res = await handleContactRequest(
      buildJsonRequest(validPayload),
      {
        PUBLIC_SITE_ENV: 'production',
        CONTACT_ALLOWED_ORIGINS: 'http://localhost:4321',
        CONTACT_TO_EMAIL: 'tienda@ejemplo.co',
        CONTACT_FROM_EMAIL: 'web@ejemplo.co',
      },
      mockAdapter,
    );

    expect(res.status).toBe(200);
    expect(sent).toHaveLength(1);
    expect(sent[0]?.replyTo).toBe('camilo@ejemplo.co');
    expect(sent[0]?.subject).toContain('Consulta uniformes barrio');
  });
});
