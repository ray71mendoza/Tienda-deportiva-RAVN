import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'public/images/catalog');
fs.mkdirSync(OUT_DIR, { recursive: true });

const BG_LIGHT = '#EFEEE6';
const BG_DARK = '#161C16';
const GREEN = '#125C36';
const GREEN_DARK = '#0B3E24';
const YELLOW = '#F2CD24';
const CHARCOAL = '#151A15';
const OFFWHITE = '#F7F6F0';
const SAND = '#E4DFCE';

function wrapSvg(
  width,
  height,
  bg,
  inner,
  { dark = false } = {},
) {
  const gridColor = dark ? 'rgba(255,255,255,0.04)' : 'rgba(17,21,17,0.045)';
  const accentLine = dark ? 'rgba(242,205,36,0.22)' : 'rgba(18,92,54,0.12)';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img">
  <defs>
    <pattern id="weave" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${gridColor}" stroke-width="1"/>
    </pattern>
    <filter id="softShadow" x="-15%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#111511" flood-opacity="${dark ? '0.45' : '0.16'}"/>
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="${bg}"/>
  <rect width="${width}" height="${height}" fill="url(#weave)"/>
  <line x1="40" y1="40" x2="${width - 40}" y2="40" stroke="${accentLine}" stroke-width="1.5"/>
  <line x1="40" y1="${height - 40}" x2="${width - 40}" y2="${height - 40}" stroke="${accentLine}" stroke-width="1.5"/>
  <g filter="url(#softShadow)">
    ${inner}
  </g>
</svg>`;
}

function jerseySilhouette({ body, accent, collar, stripeType = 'diagonal', sleeves }) {
  const sleeveColor = sleeves ?? body;
  let pattern = '';
  if (stripeType === 'diagonal') {
    pattern = `
      <path d="M 225 270 L 575 430 L 575 495 L 225 335 Z" fill="${accent}" opacity="0.95"/>
      <path d="M 225 355 L 575 515 L 575 542 L 225 382 Z" fill="${collar}" opacity="0.9"/>
    `;
  } else if (stripeType === 'vertical') {
    pattern = `
      <rect x="275" y="185" width="44" height="635" fill="${accent}" opacity="0.92"/>
      <rect x="378" y="185" width="44" height="635" fill="${accent}" opacity="0.92"/>
      <rect x="481" y="185" width="44" height="635" fill="${accent}" opacity="0.92"/>
    `;
  } else if (stripeType === 'chest') {
    pattern = `
      <rect x="225" y="340" width="350" height="86" fill="${accent}"/>
      <rect x="225" y="426" width="350" height="20" fill="${collar}"/>
    `;
  } else if (stripeType === 'side') {
    pattern = `
      <rect x="225" y="320" width="32" height="500" fill="${accent}"/>
      <rect x="543" y="320" width="32" height="500" fill="${accent}"/>
      <rect x="257" y="320" width="10" height="500" fill="${collar}"/>
      <rect x="533" y="320" width="10" height="500" fill="${collar}"/>
    `;
  } else if (stripeType === 'minimal') {
    pattern = `
      <rect x="275" y="320" width="250" height="10" fill="${accent}"/>
      <rect x="275" y="340" width="140" height="6" fill="${collar}"/>
    `;
  }

  return `
    <clipPath id="jerseyClip">
      <path d="M 290 185 L 225 205 L 115 315 L 175 405 L 225 360 L 225 820 L 575 820 L 575 360 L 625 405 L 685 315 L 575 205 L 510 185 C 475 232 325 232 290 185 Z"/>
    </clipPath>
    <path d="M 290 185 L 225 205 L 115 315 L 175 405 L 225 360 L 225 820 L 575 820 L 575 360 L 625 405 L 685 315 L 575 205 L 510 185 C 475 232 325 232 290 185 Z" fill="${body}"/>
    <path d="M 225 205 L 115 315 L 175 405 L 225 360 Z" fill="${sleeveColor}"/>
    <path d="M 575 205 L 685 315 L 625 405 L 575 360 Z" fill="${sleeveColor}"/>
    <g clip-path="url(#jerseyClip)">
      ${pattern}
    </g>
    <path d="M 290 185 C 325 245 475 245 510 185" fill="none" stroke="${collar}" stroke-width="18" stroke-linecap="round"/>
    <path d="M 122 308 L 182 398" stroke="${collar}" stroke-width="10"/>
    <path d="M 678 308 L 618 398" stroke="${collar}" stroke-width="10"/>
    <line x1="225" y1="802" x2="575" y2="802" stroke="${collar}" stroke-width="4" stroke-dasharray="10 8" opacity="0.65"/>
  `;
}

function esqueletoSilhouette({ body, accent, trim }) {
  return `
    <clipPath id="esqClip">
      <path d="M 265 180 L 325 180 C 345 270 455 270 475 180 L 535 180 C 540 285 575 340 595 365 L 595 825 L 205 825 L 205 365 C 225 340 260 285 265 180 Z"/>
    </clipPath>
    <path d="M 265 180 L 325 180 C 345 270 455 270 475 180 L 535 180 C 540 285 575 340 595 365 L 595 825 L 205 825 L 205 365 C 225 340 260 285 265 180 Z" fill="${body}"/>
    <g clip-path="url(#esqClip)">
      <path d="M 205 420 L 595 300 L 595 385 L 205 505 Z" fill="${accent}"/>
      <path d="M 205 525 L 595 405 L 595 430 L 205 550 Z" fill="${trim}"/>
    </g>
    <path d="M 325 180 C 345 270 455 270 475 180" fill="none" stroke="${trim}" stroke-width="14"/>
    <path d="M 265 180 C 260 285 225 340 205 365" fill="none" stroke="${trim}" stroke-width="10"/>
    <path d="M 535 180 C 540 285 575 340 595 365" fill="none" stroke="${trim}" stroke-width="10"/>
  `;
}

function hoodieSilhouette({ body, accent, trim }) {
  return `
    <path d="M 300 140 C 350 95 450 95 500 140 L 535 235 L 265 235 Z" fill="${body}" opacity="0.92"/>
    <path d="M 265 225 L 125 345 L 155 720 L 235 720 L 245 430 L 245 815 L 555 815 L 555 430 L 565 720 L 645 720 L 675 345 L 535 225 Z" fill="${body}"/>
    <rect x="245" y="765" width="310" height="50" fill="${trim}"/>
    <rect x="155" y="685" width="80" height="35" fill="${trim}"/>
    <rect x="565" y="685" width="80" height="35" fill="${trim}"/>
    <rect x="245" y="340" width="310" height="36" fill="${accent}"/>
    <rect x="245" y="376" width="310" height="12" fill="${YELLOW}"/>
    <path d="M 305 575 L 495 575 L 515 710 L 285 710 Z" fill="${trim}" opacity="0.45"/>
    <line x1="370" y1="240" x2="370" y2="330" stroke="${YELLOW}" stroke-width="5" stroke-linecap="round"/>
    <line x1="430" y1="240" x2="430" y2="330" stroke="${YELLOW}" stroke-width="5" stroke-linecap="round"/>
  `;
}

function shortsSilhouette({ body, stripe, cargo = false }) {
  return `
    <rect x="210" y="230" width="380" height="65" rx="8" fill="${CHARCOAL}"/>
    <path d="M 210 295 L 590 295 L 625 770 L 425 770 L 400 545 L 375 770 L 175 770 Z" fill="${body}"/>
    <path d="M 215 295 L 245 295 L 210 770 L 180 770 Z" fill="${stripe}"/>
    <path d="M 555 295 L 585 295 L 620 770 L 590 770 Z" fill="${stripe}"/>
    ${
      cargo
        ? `<rect x="225" y="470" width="110" height="145" rx="6" fill="rgba(255,255,255,0.08)" stroke="${YELLOW}" stroke-width="3"/>
           <rect x="465" y="470" width="110" height="145" rx="6" fill="rgba(255,255,255,0.08)" stroke="${YELLOW}" stroke-width="3"/>`
        : `<line x1="385" y1="265" x2="385" y2="355" stroke="${YELLOW}" stroke-width="6" stroke-linecap="round"/>
           <line x1="415" y1="265" x2="415" y2="355" stroke="${YELLOW}" stroke-width="6" stroke-linecap="round"/>`
    }
  `;
}

function pilusoSilhouette() {
  return `
    <path d="M 245 430 L 285 255 C 320 225 480 225 515 255 L 555 430 Z" fill="${GREEN}"/>
    <rect x="249" y="388" width="302" height="34" fill="${YELLOW}"/>
    <path d="M 140 545 C 215 470 585 470 660 545 L 560 430 L 240 430 Z" fill="${GREEN_DARK}"/>
    <path d="M 140 545 C 245 595 555 595 660 545 C 580 515 220 515 140 545 Z" fill="${CHARCOAL}"/>
    <rect x="245" y="640" width="310" height="16" rx="8" fill="${CHARCOAL}" opacity="0.22"/>
    <path d="M 305 705 L 495 705" stroke="${GREEN}" stroke-width="6" stroke-dasharray="10 8"/>
  `;
}

function capSilhouette({ crown, visor, mesh = true }) {
  return `
    <path d="M 210 535 C 210 330 590 330 590 535 Z" fill="${crown}"/>
    ${mesh ? `<path d="M 415 352 C 535 362 590 438 590 535 L 415 535 Z" fill="${CHARCOAL}" opacity="0.85"/>` : ''}
    <path d="M 185 535 C 280 500 520 500 665 565 C 555 620 295 620 185 535 Z" fill="${visor}"/>
    <rect x="295" y="425" width="90" height="58" rx="6" fill="${YELLOW}"/>
    <rect x="307" y="437" width="66" height="34" rx="3" fill="${GREEN}"/>
    <circle cx="400" cy="340" r="14" fill="${YELLOW}"/>
  `;
}

function flagSilhouette({ vertical = false, wide = false }) {
  if (vertical) {
    return `
      <rect x="210" y="130" width="18" height="740" rx="6" fill="${CHARCOAL}"/>
      <rect x="572" y="130" width="18" height="740" rx="6" fill="${CHARCOAL}"/>
      <rect x="228" y="170" width="344" height="540" fill="${GREEN}"/>
      <rect x="228" y="340" width="344" height="150" fill="${YELLOW}"/>
      <rect x="228" y="490" width="344" height="55" fill="${CHARCOAL}"/>
    `;
  }
  if (wide) {
    return `
      <rect x="70" y="330" width="660" height="340" rx="6" fill="${GREEN}"/>
      <rect x="70" y="430" width="660" height="115" fill="${YELLOW}"/>
      <rect x="70" y="545" width="660" height="45" fill="${CHARCOAL}"/>
      <circle cx="96" cy="356" r="8" fill="${OFFWHITE}"/>
      <circle cx="704" cy="356" r="8" fill="${OFFWHITE}"/>
      <circle cx="96" cy="644" r="8" fill="${OFFWHITE}"/>
      <circle cx="704" cy="644" r="8" fill="${OFFWHITE}"/>
    `;
  }
  return `
    <rect x="170" y="140" width="22" height="720" rx="8" fill="${CHARCOAL}"/>
    <path d="M 192 175 C 330 140 470 215 645 170 L 645 550 C 470 595 330 520 192 555 Z" fill="${GREEN}"/>
    <path d="M 192 300 C 330 265 470 340 645 295 L 645 425 C 470 470 330 395 192 430 Z" fill="${YELLOW}"/>
  `;
}

function scarfSilhouette() {
  return `
    <rect x="115" y="385" width="570" height="210" rx="8" fill="${GREEN}"/>
    <rect x="115" y="455" width="570" height="70" fill="${YELLOW}"/>
    <rect x="175" y="385" width="42" height="210" fill="${CHARCOAL}"/>
    <rect x="583" y="385" width="42" height="210" fill="${CHARCOAL}"/>
    ${Array.from({ length: 11 })
      .map(
        (_, i) =>
          `<line x1="70" y1="${395 + i * 19}" x2="115" y2="${395 + i * 19}" stroke="${YELLOW}" stroke-width="6" stroke-linecap="round"/>
           <line x1="685" y1="${395 + i * 19}" x2="730" y2="${395 + i * 19}" stroke="${YELLOW}" stroke-width="6" stroke-linecap="round"/>`,
      )
      .join('')}
  `;
}

function stickerPackSilhouette() {
  return `
    <rect x="150" y="190" width="220" height="220" rx="28" fill="${GREEN}" stroke="${OFFWHITE}" stroke-width="14"/>
    <circle cx="260" cy="300" r="64" fill="${YELLOW}"/>
    <rect x="235" y="275" width="50" height="50" fill="${CHARCOAL}" transform="rotate(45 260 300)"/>

    <polygon points="540,180 650,245 650,375 540,440 430,375 430,245" fill="${CHARCOAL}" stroke="${OFFWHITE}" stroke-width="14"/>
    <polygon points="540,225 612,268 612,352 540,395 468,352 468,268" fill="${YELLOW}"/>
    <polygon points="540,260 580,284 580,336 540,360 500,336 500,284" fill="${GREEN}"/>

    <rect x="180" y="480" width="440" height="165" rx="82" fill="${YELLOW}" stroke="${OFFWHITE}" stroke-width="14"/>
    <rect x="225" y="522" width="350" height="80" rx="40" fill="${GREEN}"/>
    <rect x="265" y="552" width="270" height="20" rx="10" fill="${YELLOW}"/>

    <circle cx="290" cy="755" r="82" fill="${CHARCOAL}" stroke="${OFFWHITE}" stroke-width="14"/>
    <circle cx="290" cy="755" r="46" fill="${GREEN}"/>
    <rect x="445" y="690" width="185" height="130" rx="22" fill="${GREEN}" stroke="${OFFWHITE}" stroke-width="14"/>
    <path d="M 475 755 L 600 755" stroke="${YELLOW}" stroke-width="24" stroke-linecap="round"/>
  `;
}

function keyringSilhouette() {
  return `
    <circle cx="400" cy="245" r="68" fill="none" stroke="${CHARCOAL}" stroke-width="24"/>
    <rect x="355" y="305" width="90" height="48" rx="10" fill="${CHARCOAL}"/>
    <rect x="330" y="345" width="140" height="465" rx="14" fill="${GREEN}"/>
    <rect x="378" y="345" width="44" height="465" fill="${YELLOW}"/>
    <rect x="330" y="750" width="140" height="30" fill="${CHARCOAL}"/>
  `;
}

function bagSilhouette({ waist = false }) {
  if (waist) {
    return `
      <rect x="85" y="455" width="630" height="62" rx="18" fill="${CHARCOAL}"/>
      <path d="M 190 365 C 240 310 560 310 610 365 L 645 585 C 580 650 220 650 155 585 Z" fill="${CHARCOAL}"/>
      <path d="M 215 415 L 585 415" stroke="${YELLOW}" stroke-width="14" stroke-linecap="round"/>
      <rect x="225" y="475" width="350" height="95" rx="14" fill="${GREEN}"/>
      <rect x="225" y="520" width="350" height="16" fill="${YELLOW}"/>
    `;
  }
  return `
    <path d="M 230 220 L 175 760" stroke="${YELLOW}" stroke-width="12"/>
    <path d="M 570 220 L 625 760" stroke="${YELLOW}" stroke-width="12"/>
    <path d="M 210 215 L 590 215 L 620 805 L 180 805 Z" rx="18" fill="${CHARCOAL}"/>
    <path d="M 190 545 L 610 445 L 616 555 L 184 655 Z" fill="${GREEN}"/>
    <path d="M 186 655 L 616 555 L 618 585 L 184 685 Z" fill="${YELLOW}"/>
    <line x1="210" y1="255" x2="590" y2="255" stroke="${YELLOW}" stroke-width="10" stroke-dasharray="18 12"/>
  `;
}

function petBandanaSilhouette() {
  return `
    <rect x="175" y="255" width="450" height="72" rx="36" fill="${CHARCOAL}"/>
    <polygon points="180,320 620,320 400,765" fill="${GREEN}"/>
    <polygon points="240,390 560,390 400,700" fill="${YELLOW}" opacity="0.92"/>
    <polygon points="295,455 505,455 400,655" fill="${GREEN}"/>
  `;
}

function wristbandSilhouette() {
  return `
    <rect x="150" y="360" width="500" height="86" rx="43" fill="${GREEN}"/>
    <rect x="150" y="392" width="500" height="22" fill="${YELLOW}"/>
    <rect x="150" y="530" width="500" height="86" rx="43" fill="${CHARCOAL}"/>
    <rect x="150" y="556" width="500" height="16" fill="${GREEN}"/>
    <rect x="150" y="572" width="500" height="16" fill="${YELLOW}"/>
  `;
}

function towelSilhouette() {
  return `
    <rect x="215" y="155" width="370" height="690" rx="16" fill="${GREEN}"/>
    <rect x="215" y="235" width="370" height="70" fill="${YELLOW}"/>
    <rect x="215" y="695" width="370" height="70" fill="${CHARCOAL}"/>
    <rect x="215" y="455" width="370" height="90" fill="${GREEN_DARK}" opacity="0.6"/>
  `;
}

function collectionBanner(titleAccent, shapes) {
  return wrapSvg(960, 720, BG_DARK, `
    <rect x="60" y="560" width="520" height="16" fill="${GREEN}"/>
    <rect x="580" y="560" width="320" height="16" fill="${titleAccent}"/>
    ${shapes}
  `, { dark: true });
}

function serviceGraphic(variant) {
  const configs = {
    'srv-asesorias.svg': `
      <rect x="150" y="130" width="900" height="640" rx="14" fill="${GREEN_DARK}" stroke="${OFFWHITE}" stroke-width="6"/>
      <line x1="600" y1="130" x2="600" y2="770" stroke="${OFFWHITE}" stroke-width="4" opacity="0.6"/>
      <circle cx="600" cy="450" r="110" fill="none" stroke="${OFFWHITE}" stroke-width="4" opacity="0.6"/>
      <circle cx="340" cy="310" r="24" fill="${YELLOW}"/>
      <circle cx="430" cy="560" r="24" fill="${YELLOW}"/>
      <circle cx="770" cy="380" r="24" fill="${OFFWHITE}"/>
      <path d="M 364 310 Q 520 260 740 370" fill="none" stroke="${YELLOW}" stroke-width="8" stroke-dasharray="14 10"/>
    `,
    'srv-dtf.svg': `
      <rect x="180" y="150" width="840" height="600" rx="12" fill="${OFFWHITE}"/>
      <rect x="240" y="210" width="720" height="480" rx="8" fill="${CHARCOAL}"/>
      <path d="M 290 540 L 910 310 L 910 390 L 290 620 Z" fill="${GREEN}"/>
      <path d="M 290 620 L 910 390 L 910 425 L 290 655 Z" fill="${YELLOW}"/>
      <circle cx="420" cy="330" r="56" fill="${YELLOW}"/>
      <rect x="520" y="290" width="260" height="24" fill="${OFFWHITE}"/>
      <rect x="520" y="335" width="180" height="18" fill="${GREEN}"/>
    `,
    'srv-sublimacion.svg': `
      <rect x="160" y="140" width="880" height="620" rx="12" fill="${GREEN}"/>
      <path d="M 160 440 L 1040 240 L 1040 420 L 160 620 Z" fill="${YELLOW}"/>
      <path d="M 160 620 L 1040 420 L 1040 500 L 160 700 Z" fill="${CHARCOAL}"/>
      <rect x="240" y="200" width="260" height="260" rx="130" fill="${OFFWHITE}" opacity="0.16"/>
    `,
    'srv-estampado.svg': `
      <rect x="200" y="140" width="800" height="620" rx="12" fill="${CHARCOAL}"/>
      <rect x="260" y="200" width="680" height="500" rx="6" fill="none" stroke="${YELLOW}" stroke-width="10"/>
      <rect x="330" y="270" width="540" height="360" fill="${GREEN}"/>
      <rect x="260" y="425" width="680" height="54" fill="${YELLOW}"/>
    `,
    'srv-confeccion.svg': `
      <path d="M 280 170 L 920 170 L 860 730 L 340 730 Z" fill="${GREEN_DARK}" stroke="${YELLOW}" stroke-width="8" stroke-dasharray="22 14"/>
      <path d="M 430 170 C 480 280 720 280 770 170" fill="none" stroke="${OFFWHITE}" stroke-width="8"/>
      <rect x="190" y="610" width="820" height="46" rx="6" fill="${YELLOW}"/>
      ${Array.from({ length: 16 })
        .map((_, i) => `<line x1="${230 + i * 48}" y1="610" x2="${230 + i * 48}" y2="636" stroke="${CHARCOAL}" stroke-width="4"/>`)
        .join('')}
    `,
  };
  return wrapSvg(1200, 900, BG_LIGHT, configs[variant]);
}

const files = {
  'prod-jersey-auriverde.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: GREEN, accent: YELLOW, collar: CHARCOAL, stripeType: 'diagonal' })),
  'prod-jersey-negro.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: CHARCOAL, accent: GREEN, collar: YELLOW, stripeType: 'diagonal' })),
  'prod-esqueleto-auriverde.svg': wrapSvg(800, 1000, BG_LIGHT, esqueletoSilhouette({ body: GREEN, accent: YELLOW, trim: CHARCOAL })),
  'prod-esqueleto-amarillo.svg': wrapSvg(800, 1000, BG_LIGHT, esqueletoSilhouette({ body: YELLOW, accent: GREEN, trim: CHARCOAL })),
  'prod-retro-heroica.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: YELLOW, accent: GREEN, collar: GREEN_DARK, stripeType: 'vertical' })),
  'prod-piluso-reversible.svg': wrapSvg(800, 1000, BG_LIGHT, pilusoSilhouette()),
  'prod-sueter-oversize.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: CHARCOAL, accent: YELLOW, collar: GREEN, stripeType: 'minimal' })),
  'prod-bandera-asta.svg': wrapSvg(800, 1000, BG_LIGHT, flagSilhouette({})),
  'prod-trapo-frente.svg': wrapSvg(800, 1000, BG_LIGHT, flagSilhouette({ wide: true })),
  'prod-gorra-trucker.svg': wrapSvg(800, 1000, BG_LIGHT, capSilhouette({ crown: GREEN, visor: CHARCOAL, mesh: true })),
  'prod-llavero-textil.svg': wrapSvg(800, 1000, BG_LIGHT, keyringSilhouette()),
  'prod-sticker-pack.svg': wrapSvg(800, 1000, BG_LIGHT, stickerPackSilhouette()),
  'prod-conjunto-infantil.svg': wrapSvg(800, 1000, BG_LIGHT, `
    <g transform="translate(80, -60) scale(0.8)">${jerseySilhouette({ body: GREEN, accent: YELLOW, collar: CHARCOAL, stripeType: 'chest' })}</g>
    <g transform="translate(175, 445) scale(0.56)">${shortsSilhouette({ body: CHARCOAL, stripe: YELLOW })}</g>
  `),
  'prod-panoleta-mascota.svg': wrapSvg(800, 1000, BG_LIGHT, petBandanaSilhouette()),
  'prod-camiseta-mascota.svg': wrapSvg(800, 1000, BG_LIGHT, `
    <g transform="translate(100, 130) scale(0.75)">${esqueletoSilhouette({ body: GREEN, accent: YELLOW, trim: OFFWHITE })}</g>
  `),
  'prod-sueter-ciudad.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: OFFWHITE, accent: GREEN, collar: YELLOW, stripeType: 'chest' })),
  'prod-jersey-alterno.svg': wrapSvg(800, 1000, BG_LIGHT, jerseySilhouette({ body: OFFWHITE, accent: GREEN, collar: YELLOW, stripeType: 'side' })),
  'prod-polo-estadio.svg': wrapSvg(800, 1000, BG_LIGHT, `
    ${jerseySilhouette({ body: GREEN_DARK, accent: YELLOW, collar: YELLOW, stripeType: 'minimal' })}
    <rect x="386" y="215" width="28" height="120" rx="6" fill="${CHARCOAL}"/>
    <circle cx="400" cy="252" r="6" fill="${YELLOW}"/>
    <circle cx="400" cy="292" r="6" fill="${YELLOW}"/>
  `),
  'prod-shorts-estadio.svg': wrapSvg(800, 1000, BG_LIGHT, shortsSilhouette({ body: CHARCOAL, stripe: GREEN })),
  'prod-bermuda-cargo.svg': wrapSvg(800, 1000, BG_LIGHT, shortsSilhouette({ body: '#272E27', stripe: GREEN_DARK, cargo: true })),
  'prod-hoodie-carbon.svg': wrapSvg(800, 1000, BG_LIGHT, hoodieSilhouette({ body: CHARCOAL, accent: GREEN, trim: '#232B23' })),
  'prod-rompevientos.svg': wrapSvg(800, 1000, BG_LIGHT, hoodieSilhouette({ body: GREEN, accent: CHARCOAL, trim: GREEN_DARK })),
  'prod-track-jacket.svg': wrapSvg(800, 1000, BG_LIGHT, `
    ${hoodieSilhouette({ body: GREEN_DARK, accent: YELLOW, trim: CHARCOAL })}
    <line x1="400" y1="225" x2="400" y2="815" stroke="${YELLOW}" stroke-width="6"/>
  `),
  'prod-dad-hat.svg': wrapSvg(800, 1000, BG_LIGHT, capSilhouette({ crown: GREEN_DARK, visor: GREEN_DARK, mesh: false })),
  'prod-cuello-gaiter.svg': wrapSvg(800, 1000, BG_LIGHT, `
    <rect x="235" y="210" width="330" height="580" rx="26" fill="${GREEN}"/>
    <path d="M 235 370 L 565 250 L 565 385 L 235 505 Z" fill="${YELLOW}"/>
    <path d="M 235 535 L 565 415 L 565 480 L 235 600 Z" fill="${CHARCOAL}"/>
  `),
  'prod-dos-palos.svg': wrapSvg(800, 1000, BG_LIGHT, flagSilhouette({ vertical: true })),
  'prod-bufanda-sublimada.svg': wrapSvg(800, 1000, BG_LIGHT, scarfSilhouette()),
  'prod-tula-deportiva.svg': wrapSvg(800, 1000, BG_LIGHT, bagSilhouette({ waist: false })),
  'prod-canguro-urbano.svg': wrapSvg(800, 1000, BG_LIGHT, bagSilhouette({ waist: true })),
  'prod-manilla-tejida.svg': wrapSvg(800, 1000, BG_LIGHT, wristbandSilhouette()),
  'prod-toalla-microfibra.svg': wrapSvg(800, 1000, BG_LIGHT, towelSilhouette()),
  'placeholder-jersey.svg': wrapSvg(800, 1000, SAND, jerseySilhouette({ body: GREEN, accent: YELLOW, collar: CHARCOAL, stripeType: 'diagonal' })),

  // Collection banners
  'cat-tribuna.svg': collectionBanner(YELLOW, `
    <g transform="translate(80, 40) scale(0.54)">${esqueletoSilhouette({ body: GREEN, accent: YELLOW, trim: OFFWHITE })}</g>
    <g transform="translate(460, 85) scale(0.5)">${flagSilhouette({})}</g>
  `),
  'cat-zona-auriverde.svg': collectionBanner(YELLOW, `
    <g transform="translate(90, 45) scale(0.54)">${jerseySilhouette({ body: YELLOW, accent: GREEN, collar: CHARCOAL, stripeType: 'vertical' })}</g>
    <g transform="translate(490, 110) scale(0.46)">${pilusoSilhouette()}</g>
  `),
  'cat-accesorios.svg': collectionBanner(YELLOW, `
    <g transform="translate(75, 70) scale(0.5)">${stickerPackSilhouette()}</g>
    <g transform="translate(495, 80) scale(0.5)">${bagSilhouette({ waist: true })}</g>
  `),

  // Service visuals
  'srv-asesorias.svg': serviceGraphic('srv-asesorias.svg'),
  'srv-dtf.svg': serviceGraphic('srv-dtf.svg'),
  'srv-sublimacion.svg': serviceGraphic('srv-sublimacion.svg'),
  'srv-estampado.svg': serviceGraphic('srv-estampado.svg'),
  'srv-confeccion.svg': serviceGraphic('srv-confeccion.svg'),
};

let count = 0;
for (const [name, svg] of Object.entries(files)) {
  fs.writeFileSync(path.join(OUT_DIR, name), svg, 'utf8');
  count += 1;
}

console.log(`Generated ${count} catalog SVG assets in ${OUT_DIR}`);
