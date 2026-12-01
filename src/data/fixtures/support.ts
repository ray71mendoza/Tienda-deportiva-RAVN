import type { FaqItem, PolicyPageContent, SizeGuide } from '@/domain/types';

export const DEMO_FAQS: FaqItem[] = [
  {
    id: 'faq-como-pedir',
    category: 'pedidos',
    question: '¿Cómo funciona un pedido por WhatsApp?',
    answer:
      'Explora el catálogo, elige la talla y el color de cada prenda y agrégala a tu lista de pedido. Cuando termines, presiona “Pedir por WhatsApp” para abrir un mensaje ya estructurado con tus referencias y el subtotal estimado de productos. Por ese chat confirmamos disponibilidad vigente, costo de entrega y forma de pago.',
    order: 1,
    provenance: 'demo',
  },
  {
    id: 'faq-carrito-reserva',
    category: 'pedidos',
    question: '¿Agregar productos al carrito confirma la compra o separa inventario?',
    answer:
      'No. El carrito funciona como una lista de solicitud de pedido guardada en tu navegador. La compra únicamente se concreta cuando nuestro equipo confirma existencias y acuerda el pago contigo por WhatsApp.',
    order: 2,
    provenance: 'demo',
  },
  {
    id: 'faq-disponible-vs-pedido',
    category: 'pedidos',
    question: '¿Cuál es la diferencia entre “Disponible” y “Bajo pedido”?',
    answer:
      '“Disponible” indica referencias que el equipo mantiene marcadas para despacho habitual previa confirmación por chat. “Bajo pedido” corresponde a piezas que se confeccionan o estampan una vez acordada tu solicitud; el tiempo estimado de entrega se confirma directamente antes de iniciar la producción.',
    order: 3,
    provenance: 'demo',
  },
  {
    id: 'faq-tallas',
    category: 'tallas',
    question: '¿Cómo elijo mi talla correctamente?',
    answer:
      'En cada ficha de producto encuentras un enlace a la guía de tallas correspondiente. Si dudas entre dos tallas o prefieres un calce más holgado (oversize) para el clima de Cartagena, escríbenos por WhatsApp antes de confirmar y te orientamos.',
    order: 4,
    provenance: 'demo',
  },
  {
    id: 'faq-personalizados',
    category: 'taller',
    question: '¿Puedo cotizar uniformes o prendas personalizadas con mi diseño?',
    answer:
      'Sí. En la sección “Taller y personalizados” puedes diligenciar el formulario guiado indicando la técnica (DTF, sublimación, estampado, corte y confección), la prenda, la cantidad y si ya cuentas con el arte. Los archivos o referencias visuales se comparten luego directamente por WhatsApp.',
    order: 5,
    provenance: 'demo',
  },
  {
    id: 'faq-envios-cambios',
    category: 'envios',
    question: '¿Cómo coordino entregas en Cartagena, envíos o cambios?',
    answer:
      'Las zonas de cobertura, modalidades de entrega local en Cartagena, tarifas de envío nacional y condiciones vigentes de cambio se confirman directamente por WhatsApp antes de cerrar tu solicitud. También puedes consultar la página de Envíos y cambios para revisar la información publicada.',
    order: 6,
    provenance: 'demo',
  },
];

export const DEMO_SIZE_GUIDES: SizeGuide[] = [
  {
    slug: 'camisetas-adulto',
    title: 'Guía referencial — Camisetas, esqueletos y suéteres (Adulto)',
    garmentScope: 'Camisetas deportivas, esqueletos, polos y suéteres casuales',
    note: 'Medidas en centímetros (cm) de carácter ilustrativo para la vista previa. Antes de confirmar tu pedido, valida las medidas exactas de la referencia con el equipo por WhatsApp.',
    isIllustrative: true,
    columns: ['Talla', 'Ancho de pecho (cm)', 'Largo total (cm)'],
    rows: [
      ['S', '49 – 51', '68 – 70'],
      ['M', '52 – 54', '71 – 73'],
      ['L', '55 – 57', '74 – 76'],
      ['XL', '58 – 60', '77 – 79'],
      ['XXL', '61 – 64', '80 – 82'],
    ],
    howToMeasure: [
      'Extiende una camiseta que te quede cómoda sobre una superficie plana.',
      'Ancho de pecho: mide en línea recta de axila a axila.',
      'Largo total: mide desde el punto más alto del hombro junto al cuello hasta el borde inferior.',
    ],
    provenance: 'demo',
  },
  {
    slug: 'buzos-chaquetas',
    title: 'Guía referencial — Buzos y chaquetas',
    garmentScope: 'Buzos con capota, rompevientos y chaquetas de viaje',
    note: 'Medidas en centímetros (cm) de carácter ilustrativo para la vista previa. Confirma el molde real de cada lote por WhatsApp.',
    isIllustrative: true,
    columns: ['Talla', 'Ancho de pecho (cm)', 'Largo total (cm)', 'Manga (cm)'],
    rows: [
      ['S', '53 – 55', '67 – 69', '61'],
      ['M', '56 – 58', '70 – 72', '63'],
      ['L', '59 – 61', '73 – 75', '65'],
      ['XL', '62 – 64', '76 – 78', '67'],
    ],
    howToMeasure: [
      'Mide un buzo o chaqueta similar extendido en plano, sin estirar la tela.',
      'Si buscas usarlo sobre otra camiseta deportiva, considera elegir una talla más holgada.',
    ],
    provenance: 'demo',
  },
  {
    slug: 'infantil',
    title: 'Guía referencial — Conjuntos infantiles',
    garmentScope: 'Conjuntos de camiseta y pantaloneta para niños',
    note: 'Medidas en centímetros (cm) de carácter ilustrativo para la vista previa. Confirma disponibilidad de tallaje infantil por WhatsApp.',
    isIllustrative: true,
    columns: ['Talla', 'Edad aprox. referencial', 'Ancho pecho (cm)', 'Largo camiseta (cm)'],
    rows: [
      ['4', '3 – 4 años', '34', '45'],
      ['6', '5 – 6 años', '37', '49'],
      ['8', '7 – 8 años', '40', '53'],
      ['10', '9 – 10 años', '43', '57'],
      ['12', '11 – 12 años', '46', '61'],
    ],
    howToMeasure: [
      'Usa como guía la talla habitual que viste el niño o mide una camiseta cómoda en plano.',
    ],
    provenance: 'demo',
  },
  {
    slug: 'mascotas',
    title: 'Guía referencial — Mascotas (pañoletas y camisetas)',
    garmentScope: 'Camisetas y pañoletas para perros',
    note: 'Medidas en centímetros (cm) de carácter ilustrativo para la vista previa. Mide el contorno del cuello y el lomo de tu mascota antes de pedir.',
    isIllustrative: true,
    columns: ['Talla', 'Contorno cuello (cm)', 'Largo lomo (cm)'],
    rows: [
      ['S', '24 – 30', '26 – 30'],
      ['M', '31 – 38', '32 – 38'],
      ['L', '39 – 48', '40 – 48'],
    ],
    howToMeasure: [
      'Contorno de cuello: mide alrededor de la base del cuello dejando dos dedos de holgura.',
      'Largo de lomo: mide desde la base del cuello hasta el inicio de la cola.',
    ],
    provenance: 'demo',
  },
];

export const DEMO_POLICY_PAGES: Record<
  'privacidad' | 'envios-y-cambios',
  PolicyPageContent
> = {
  privacidad: {
    slug: 'privacidad',
    title: 'Política de privacidad y tratamiento de datos',
    subtitle:
      'Borrador estructural para vista previa. Debe ser revisado y aprobado por los responsables del negocio antes del lanzamiento a producción.',
    status: 'draft',
    lastUpdatedNote:
      'Borrador pendiente de aprobación legal y registro de responsable del tratamiento (Ley 1581 de 2012, Colombia).',
    sections: [
      {
        heading: '1. Responsable del tratamiento (pendiente de completar)',
        paragraphs: [
          'Antes de publicar en producción, el propietario debe registrar en Sanity CMS la razón social o nombre legal del responsable, documento de identificación/NIT, ciudad y correo oficial de atención de habeas data.',
        ],
      },
      {
        heading: '2. Qué datos se recogen en este sitio web',
        paragraphs: [
          'Este sitio no crea cuentas de cliente ni almacena tarjetas o pagos en línea. La lista de pedido se guarda únicamente en el almacenamiento local de tu navegador para facilitar la preparación del mensaje hacia WhatsApp.',
          'Cuando utilizas el formulario de contacto, se procesan los datos que ingreses voluntariamente (nombre, correo, teléfono opcional, asunto y mensaje) con el único fin de responder tu consulta.',
        ],
      },
      {
        heading: '3. Conversaciones por WhatsApp',
        paragraphs: [
          'Al hacer clic en “Pedir por WhatsApp” o “Enviar cotización por WhatsApp”, la conversación se realiza directamente a través de la aplicación de WhatsApp bajo sus propios términos y políticas.',
        ],
      },
      {
        heading: '4. Derechos de los titulares',
        paragraphs: [
          'De acuerdo con la normativa colombiana vigente de protección de datos personales, el titular puede conocer, actualizar, rectificar o solicitar la supresión de sus datos escribiendo al canal oficial que el negocio publique en esta sección.',
        ],
      },
    ],
    provenance: 'demo',
  },
  'envios-y-cambios': {
    slug: 'envios-y-cambios',
    title: 'Envíos, entregas y cambios',
    subtitle:
      'Borrador operativo para vista previa. Las tarifas, coberturas y condiciones exactas serán confirmadas por el negocio antes de salir a producción.',
    status: 'draft',
    lastUpdatedNote:
      'Borrador pendiente de definir zonas de entrega en Cartagena, transportadoras, plazos y reglas de cambio.',
    sections: [
      {
        heading: '1. Confirmación antes del despacho',
        paragraphs: [
          'Todos los pedidos y cotizaciones se coordinan por WhatsApp. Ninguna solicitud enviada desde la web implica cargo automático ni reserva inmediata hasta recibir confirmación directa de nuestro equipo.',
        ],
      },
      {
        heading: '2. Entregas en Cartagena de Indias y envíos nacionales',
        paragraphs: [
          'Las modalidades de entrega en Cartagena (punto de encuentro o domicilio) y las opciones de envío a otras ciudades de Colombia se acuerdan en el chat de WhatsApp según ubicación y peso del paquete.',
          'El valor del envío no está incluido en el subtotal estimado que muestra el carrito y se informa por separado antes de confirmar el pago.',
        ],
      },
      {
        heading: '3. Prendas bajo pedido y trabajos personalizados',
        paragraphs: [
          'Los artículos marcados como “Bajo pedido” y los trabajos realizados en el taller de personalización (DTF, sublimación, estampado o confección especial) requieren validación previa de diseño, tallas y tiempos de elaboración por WhatsApp.',
        ],
      },
      {
        heading: '4. Consultas sobre cambios',
        paragraphs: [
          'Las condiciones y plazos definitivos para cambios por talla o garantías serán publicados en este espacio una vez aprobados por la administración de la tienda. Mientras tanto, consúltalos antes de cerrar tu solicitud por WhatsApp.',
        ],
      },
    ],
    provenance: 'demo',
  },
};
