import { useEffect, useMemo, useState, type SyntheticEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import {
  buildSportsAdvisoryWhatsAppPayload,
  buildTextileQuoteWhatsAppPayload,
} from '@/lib/whatsapp';

interface ServiceOption {
  slug: string;
  title: string;
  inquiryType: 'textile' | 'advisory';
}

interface GuidedQuoteFormProps {
  services: ServiceOption[];
  whatsappNumber?: string;
  initialServiceSlug?: string;
}

const NEED_ADVICE_SLUG = 'necesito-asesoria';

export default function GuidedQuoteForm({
  services,
  whatsappNumber,
  initialServiceSlug,
}: GuidedQuoteFormProps) {
  const [selectedService, setSelectedService] = useState<string>(
    initialServiceSlug || NEED_ADVICE_SLUG,
  );
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Textile quote fields
  const [garmentType, setGarmentType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [sizesNote, setSizesNote] = useState('');
  const [colorsAndPersonalization, setColorsAndPersonalization] = useState('');
  const [hasArtwork, setHasArtwork] = useState<'si' | 'en-proceso' | 'no'>('en-proceso');
  const [desiredDate, setDesiredDate] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [notes, setNotes] = useState('');

  // Sports advisory fields
  const [groupType, setGroupType] = useState('');
  const [advisoryTopic, setAdvisoryTopic] = useState('');
  const [preferredPeriod, setPreferredPeriod] = useState('');
  const [advisoryNotes, setAdvisoryNotes] = useState('');

  // Read optional query parameters (?servicio=...&producto=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const srvParam = params.get('servicio');
    const prodParam = params.get('producto');
    if (
      srvParam &&
      services.some((s) => s.slug === srvParam)
    ) {
      setSelectedService(srvParam);
    }
    if (prodParam) {
      setGarmentType(prodParam);
    }
  }, [services]);

  const currentServiceObj = services.find((s) => s.slug === selectedService);
  const isAdvisoryMode = currentServiceObj?.inquiryType === 'advisory';

  const serviceLabel =
    selectedService === NEED_ADVICE_SLUG
      ? 'Necesito asesoría para elegir la técnica'
      : (currentServiceObj?.title ?? 'Personalización textil');

  const waPayload = useMemo(() => {
    if (isAdvisoryMode) {
      return buildSportsAdvisoryWhatsAppPayload({
        groupType,
        topic: advisoryTopic,
        preferredPeriod,
        notes: advisoryNotes,
        whatsappNumber,
      });
    }
    return buildTextileQuoteWhatsAppPayload({
      serviceLabel,
      garmentType,
      quantity,
      sizesNote,
      colorsAndPersonalization,
      hasArtwork,
      desiredDate,
      referenceUrl,
      notes,
      whatsappNumber,
    });
  }, [
    isAdvisoryMode,
    groupType,
    advisoryTopic,
    preferredPeriod,
    advisoryNotes,
    serviceLabel,
    garmentType,
    quantity,
    sizesNote,
    colorsAndPersonalization,
    hasArtwork,
    desiredDate,
    referenceUrl,
    notes,
    whatsappNumber,
  ]);

  function handleReviewSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    if (isAdvisoryMode) {
      if (groupType.trim().length < 2) {
        setFormError('Cuéntanos qué tipo de grupo, equipo o iniciativa consulta.');
        return;
      }
      if (advisoryTopic.trim().length < 6) {
        setFormError('Describe brevemente el tema de la asesoría deportiva.');
        return;
      }
      setStep('review');
      return;
    }

    if (garmentType.trim().length < 2) {
      setFormError('Indica la prenda o artículo que deseas cotizar.');
      return;
    }
    if (quantity.trim().length < 1) {
      setFormError('Indica una cantidad aproximada (puede ser desde 1 unidad o un rango).');
      return;
    }
    if (colorsAndPersonalization.trim().length < 4) {
      setFormError('Cuéntanos los colores o la personalización que imaginas.');
      return;
    }
    if (referenceUrl.trim() && !/^https?:\/\/.+/i.test(referenceUrl.trim())) {
      setFormError('El enlace de referencia debe comenzar con http:// o https://.');
      return;
    }

    setStep('review');
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(waPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // User can copy from textarea
    }
  }

  return (
    <div className="rounded-sm border border-[#d9d8ce] bg-white p-5 sm:p-8">
      <div className="mb-6 border-b border-[#efeee6] pb-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#125c36]">
          Solicitud guiada · Sin cobros ni precios inventados
        </p>
        <h2 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#111511] sm:text-4xl">
          {isAdvisoryMode
            ? 'Consultar asesoría deportiva'
            : 'Cotizar mi proyecto con el taller'}
        </h2>
        <p className="mt-1.5 text-sm text-[#565d54]">
          Completa solo lo necesario para preparar tu mensaje estructurado. Si tienes archivos de arte o referencias visuales, podrás enviarlos directamente al abrir el chat de WhatsApp.
        </p>
      </div>

      {/* Mode / Service Selector */}
      <div className="mb-6">
        <label
          htmlFor="quote-service-select"
          className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
        >
          Servicio o técnica
        </label>
        <select
          id="quote-service-select"
          value={selectedService}
          onChange={(e) => {
            setSelectedService(e.target.value);
            setStep('form');
            setFormError(null);
          }}
          className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm font-semibold text-[#111511]"
        >
          <option value={NEED_ADVICE_SLUG}>
            Necesito asesoría (no sé qué técnica elegir todavía)
          </option>
          {services.map((srv) => (
            <option key={srv.slug} value={srv.slug}>
              {srv.title}
            </option>
          ))}
        </select>
      </div>

      {step === 'review' ? (
        <div className="space-y-5">
          <div className="rounded-sm border border-[#b7dec5] bg-[#e8f2ec] p-4 text-sm text-[#0d4b2a]">
            <p className="font-bold">Revisa tu solicitud antes de enviarla</p>
            <p className="mt-1 text-xs">
              Nuestro equipo revisará viabilidad, tiempos y valor real directamente contigo en WhatsApp.
            </p>
          </div>

          <div>
            <label
              htmlFor="quote-preview-text"
              className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
            >
              Mensaje estructurado para WhatsApp
            </label>
            <textarea
              id="quote-preview-text"
              readOnly
              rows={11}
              value={waPayload.message}
              className="mt-1.5 w-full rounded-sm border border-[#d9d8ce] bg-[#f7f6f0] p-3 font-mono text-xs leading-relaxed text-[#111511]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {waPayload.isConfigured && waPayload.url ? (
              <a
                href={waPayload.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enviar cotización por WhatsApp
              </a>
            ) : null}

            <button
              type="button"
              onClick={handleCopy}
              className={
                waPayload.isConfigured
                  ? 'btn-outline flex-1'
                  : 'btn-primary flex-1'
              }
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Solicitud copiada
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copiar solicitud de cotización
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setStep('form')}
              className="btn-outline"
            >
              <Edit3 className="h-4 w-4" aria-hidden="true" />
              Editar datos
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReviewSubmit} noValidate className="space-y-5">
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-sm border border-[#e3a39f] bg-[#fdeceb] p-3 text-xs font-semibold text-[#8c1d18]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          {isAdvisoryMode ? (
            <>
              <div>
                <label
                  htmlFor="advisory-group"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Tipo de grupo o perfil <span className="text-[#8c1d18]">*</span>
                </label>
                <input
                  id="advisory-group"
                  type="text"
                  required
                  value={groupType}
                  onChange={(e) => setGroupType(e.target.value)}
                  placeholder="Ej.: Equipo de microfútbol de barrio, torneo recreativo, colegio..."
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                />
              </div>

              <div>
                <label
                  htmlFor="advisory-topic"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  ¿Sobre qué necesitas orientación? <span className="text-[#8c1d18]">*</span>
                </label>
                <textarea
                  id="advisory-topic"
                  rows={3}
                  required
                  value={advisoryTopic}
                  onChange={(e) => setAdvisoryTopic(e.target.value)}
                  placeholder="Cuéntanos brevemente tu consulta para confirmar el alcance del servicio..."
                  className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-3 text-sm text-[#111511]"
                />
              </div>

              <div>
                <label
                  htmlFor="advisory-period"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Fecha o momento estimado (opcional)
                </label>
                <input
                  id="advisory-period"
                  type="text"
                  value={preferredPeriod}
                  onChange={(e) => setPreferredPeriod(e.target.value)}
                  placeholder="Ej.: Próximo mes, fin de semana..."
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                />
              </div>

              <div>
                <label
                  htmlFor="advisory-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Notas adicionales (opcional)
                </label>
                <textarea
                  id="advisory-notes"
                  rows={2}
                  value={advisoryNotes}
                  onChange={(e) => setAdvisoryNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-3 text-sm text-[#111511]"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-garment"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                  >
                    Prenda o artículo <span className="text-[#8c1d18]">*</span>
                  </label>
                  <input
                    id="quote-garment"
                    type="text"
                    required
                    value={garmentType}
                    onChange={(e) => setGarmentType(e.target.value)}
                    placeholder="Ej.: Uniformes de microfútbol, esqueletos, gorras, bandera..."
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                  >
                    Cantidad aproximada <span className="text-[#8c1d18]">*</span>
                  </label>
                  <input
                    id="quote-quantity"
                    type="text"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Ej.: 15 uniformes, 1 bandera, 30 suéteres..."
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-sizes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                  >
                    Tallas o medidas (si aplica)
                  </label>
                  <input
                    id="quote-sizes"
                    type="text"
                    value={sizesNote}
                    onChange={(e) => setSizesNote(e.target.value)}
                    placeholder="Ej.: 4 S, 6 M, 5 L · o 3 × 1,5 metros"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-date"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                  >
                    Fecha deseada (solicitud, no compromiso)
                  </label>
                  <input
                    id="quote-date"
                    type="date"
                    value={desiredDate}
                    onChange={(e) => setDesiredDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-colors"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Colores y personalización deseada <span className="text-[#8c1d18]">*</span>
                </label>
                <textarea
                  id="quote-colors"
                  rows={2}
                  required
                  value={colorsAndPersonalization}
                  onChange={(e) => setColorsAndPersonalization(e.target.value)}
                  placeholder="Ej.: Base verde oscuro con dorsales amarillos, escudo de nuestro equipo en el pecho..."
                  className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-3 text-sm text-[#111511]"
                />
              </div>

              <fieldset className="space-y-2">
                <legend className="text-xs font-bold uppercase tracking-wider text-[#111511]">
                  ¿Tienes el arte o diseño listo?
                </legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {[
                    { value: 'si', label: 'Sí, lo envío por WhatsApp' },
                    { value: 'en-proceso', label: 'Tengo una idea / borrador' },
                    { value: 'no', label: 'No, necesito orientación' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-xs font-semibold ${
                        hasArtwork === opt.value
                          ? 'border-[#125c36] bg-[#e8f2ec] text-[#0d4b2a]'
                          : 'border-[#d9d8ce] bg-[#f7f6f0] text-[#111511]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="hasArtwork"
                        value={opt.value}
                        checked={hasArtwork === opt.value}
                        onChange={() =>
                          setHasArtwork(opt.value as 'si' | 'en-proceso' | 'no')
                        }
                        className="accent-[#125c36]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-[#565d54]">
                  No necesitas subir archivos aquí: cuando abras el chat de WhatsApp puedes adjuntar tu logotipo o boceto directamente.
                </p>
              </fieldset>

              <div>
                <label
                  htmlFor="quote-ref-url"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Enlace de referencia (opcional)
                </label>
                <input
                  id="quote-ref-url"
                  type="url"
                  value={referenceUrl}
                  onChange={(e) => setReferenceUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] px-3 text-sm text-[#111511]"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111511]"
                >
                  Descripción o notas adicionales (opcional)
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cuéntanos detalles de entrega en Cartagena, tipo de tela preferido o cualquier inquietud..."
                  className="mt-1.5 w-full rounded-sm border border-[#b9b9ad] bg-[#f7f6f0] p-3 text-sm text-[#111511]"
                />
              </div>
            </>
          )}

          <button type="submit" className="btn-green w-full sm:w-auto">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Revisar mensaje de solicitud
          </button>
        </form>
      )}
    </div>
  );
}
