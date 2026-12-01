import { useState, type SyntheticEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { validateContactSubmission } from '@/lib/contact-schema';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

interface ContactFormProps {
  whatsappNumber?: string;
}

interface ApiResponse {
  ok: boolean;
  mode?: 'delivered' | 'dev_dry_run';
  message?: string;
  errors?: Record<string, string>;
}

export default function ContactForm({ whatsappNumber }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'dry_run' | 'error';
    text: string;
  } | null>(null);

  const fallbackWa = buildWhatsAppUrl(
    whatsappNumber,
    'Hola, intenté comunicarme desde el formulario de contacto y quisiera hacer una consulta.',
  );

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatusMessage(null);
    setFieldErrors({});

    const clientCheck = validateContactSubmission({
      name,
      email,
      phone,
      subject,
      message,
      privacyAccepted,
      website,
    });

    if (!clientCheck.ok) {
      setFieldErrors(clientCheck.errors as Record<string, string>);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          privacyAccepted,
          website,
        }),
      });

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('application/json')) {
        setStatusMessage({
          kind: 'error',
          text: 'El servicio de envío de correo no está disponible en este servidor estático local. Para probar el endpoint, ejecuta el entorno con Cloudflare Pages Functions o escríbenos por WhatsApp.',
        });
        return;
      }

      const payload = (await response.json()) as ApiResponse;

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setFieldErrors(payload.errors);
        }
        setStatusMessage({
          kind: 'error',
          text:
            payload.message ??
            'No fue posible enviar tu mensaje en este momento. Intenta más tarde o comunícate por WhatsApp.',
        });
        return;
      }

      if (payload.mode === 'dev_dry_run') {
        setStatusMessage({
          kind: 'dry_run',
          text:
            payload.message ??
            'Validación exitosa en modo de desarrollo local (no se envió correo real).',
        });
      } else {
        setStatusMessage({
          kind: 'success',
          text:
            payload.message ??
            'Recibimos tu mensaje correctamente. Te responderemos al correo registrado.',
        });
        setName('');
        setEmail('');
        setPhone('');
        setSubject('');
        setMessage('');
        setPrivacyAccepted(false);
      }
    } catch {
      setStatusMessage({
        kind: 'error',
        text: 'No se pudo conectar con el servicio de correo. Verifica tu conexión o comunícate por WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-sm border border-[#d9d8ce] bg-white p-5 sm:p-7"
    >
      <div className="border-b border-[#efeee6] pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#125c36]">
          Formulario por correo electrónico
        </p>
        <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#111511]">
          Envíanos un mensaje
        </h2>
        <p className="mt-1 text-sm text-[#565d54]">
          Usa este formulario para consultas generales, alianzas o solicitudes por correo. Para pedidos inmediatos del catálogo, te recomendamos WhatsApp.
        </p>
      </div>

      {/* Honeypot hidden from real users and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">No llenar este campo</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {statusMessage && (
        <div
          role={statusMessage.kind === 'error' ? 'alert' : 'status'}
          className={`flex items-start gap-2.5 rounded-sm border p-4 text-sm ${
            statusMessage.kind === 'error'
              ? 'border-[#e3a39f] bg-[#fdeceb] text-[#8c1d18]'
              : statusMessage.kind === 'dry_run'
                ? 'border-[#e8cf7a] bg-[#fcf6d8] text-[#574000]'
                : 'border-[#b7dec5] bg-[#e4f3ea] text-[#0d4b2a]'
          }`}
        >
          {statusMessage.kind === 'error' ? (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <div className="space-y-2">
            <p className="font-semibold">{statusMessage.text}</p>
            {statusMessage.kind === 'error' && fallbackWa.isConfigured && fallbackWa.url && (
              <a
                href={fallbackWa.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Escribir directamente por WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Nombre completo <span className="text-[#8c1d18]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1 text-xs font-semibold text-[#8c1d18]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Correo electrónico de respuesta <span className="text-[#8c1d18]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1 text-xs font-semibold text-[#8c1d18]">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Teléfono o WhatsApp (opcional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
          />
          {fieldErrors.phone && (
            <p id="contact-phone-error" className="mt-1 text-xs font-semibold text-[#8c1d18]">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
          >
            Asunto <span className="text-[#8c1d18]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={140}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
            className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
          />
          {fieldErrors.subject && (
            <p id="contact-subject-error" className="mt-1 text-xs font-semibold text-[#8c1d18]">
              {fieldErrors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
        >
          Mensaje <span className="text-[#8c1d18]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-3 text-sm text-[#111511]"
        />
        {fieldErrors.message && (
          <p id="contact-message-error" className="mt-1 text-xs font-semibold text-[#8c1d18]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#353b34]">
          <input
            type="checkbox"
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#125c36]"
          />
          <span>
            Autorizo el uso de estos datos únicamente para responder mi consulta, de acuerdo con el aviso de{' '}
            <a href="/privacidad" className="font-bold text-[#125c36] underline">
              privacidad y tratamiento de datos
            </a>
            .
          </span>
        </label>
        {fieldErrors.privacyAccepted && (
          <p className="mt-1 text-xs font-semibold text-[#8c1d18]">
            {fieldErrors.privacyAccepted}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-green w-full sm:w-auto disabled:opacity-60"
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        {submitting ? 'Enviando mensaje...' : 'Enviar mensaje por correo'}
      </button>
    </form>
  );
}
