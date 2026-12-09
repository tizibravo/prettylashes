export const clientConfig = {
  brand: {
    name: 'Aura',
    tagline: 'Estética & Spa',
    theme: {
      '--color-bg': '#FAF9F6',
      '--color-surface': '#F2EFE9',
      '--color-accent': '#B89782',
      '--color-accent-hover': '#A4826C',
      '--color-text': '#1C1917',
      '--color-text-muted': '#57534E',
      '--color-border': '#E7E2DC',
    },
    whatsappNumber: '5491155550199',
    defaultWhatsappMessage:
      'Hola Aura Estética, me gustaría consultar por disponibilidad para reservar un turno.',
    address: 'Av. Santa Fe 2450, Piso 3, Recoleta, CABA',
    mapUrl: 'https://maps.google.com/?q=Av.+Santa+Fe+2450,+Buenos+Aires',
    hours: [
      { days: 'Lunes a Viernes', time: '09:30 a 20:00 hs' },
      { days: 'Sábados', time: '10:00 a 16:00 hs' },
    ],
    socials: [
      { label: 'Instagram', url: 'https://instagram.com' },
      { label: 'WhatsApp', url: 'https://wa.me/5491155550199' },
    ],
    legalLinks: [
      { label: 'Política de privacidad', href: '#privacidad' },
      { label: 'Términos de reserva', href: '#terminos' },
    ],
  },

  sectionsEnabled: {
    metrics: true,
    pricingMenu: true,
    testimonials: true,
  },

  navigation: [
    { label: 'Esencia', href: '#esencia' },
    { label: 'Tratamientos', href: '#tratamientos' },
    { label: 'Método', href: '#metodo' },
    { label: 'Espacio', href: '#espacio' },
    { label: 'Carta', href: '#carta', requiresFlag: 'pricingMenu' },
    { label: 'Experiencias', href: '#testimonios', requiresFlag: 'testimonials' },
  ],

  hero: {
    title: 'Cuidado consciente para la salud natural de tu piel',
    subtitle:
      'Protocolos faciales y corporales personalizados, diseñados para devolver luminosidad, calma y equilibrio sin procedimientos invasivos.',
    primaryCta: {
      label: 'Reservar turno',
      whatsappMessage:
        'Hola Aura Estética, quisiera reservar un turno para una primera evaluación.',
    },
    secondaryCta: {
      label: 'Ver tratamientos',
      href: '#tratamientos',
    },
    backgroundImage:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=2000&q=85',
    backgroundAlt: 'Tratamiento facial suave en cabina de estética cálida',
  },

  manifesto: {
    id: 'esencia',
    statement:
      'Creemos que la piel refleja el descanso, el cuidado y la constancia. A través de protocolos nobles y tecnología no invasiva, acompañamos la belleza real de forma serena y personalizada.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Textura de piel hidratada con luz natural cálida',
    captionText:
      'Cada sesión combina diagnóstico cosmetológico preciso, activos dermocosméticos seleccionados y un entorno pensado para bajar el ritmo.',
  },

  treatmentsGrid: {
    id: 'tratamientos',
    heading: 'Protocolos diseñados a medida de tu piel',
    ctaLabel: 'Consultar por WhatsApp',
    items: [
      {
        title: 'Limpieza profunda',
        image:
          'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=85',
        alt: 'Limpieza facial profunda con emulsión calmante',
        whatsappMessage:
          'Hola Aura Estética, quiero consultar por el tratamiento de Limpieza profunda.',
      },
      {
        title: 'Terapia facial',
        image:
          'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=85',
        alt: 'Masaje facial descongestivo y terapia hidratante',
        whatsappMessage:
          'Hola Aura Estética, quiero consultar por la Terapia facial.',
      },
      {
        title: 'Renovación de piel',
        image:
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=85',
        alt: 'Aplicación de suero renovador sobre el rostro',
        whatsappMessage:
          'Hola Aura Estética, quiero consultar por el protocolo de Renovación de piel.',
      },
      {
        title: 'Modelado corporal',
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=85',
        alt: 'Drenaje linfático y masaje corporal relajante',
        whatsappMessage:
          'Hola Aura Estética, quiero consultar por tratamientos de Modelado corporal.',
      },
    ],
  },

  process: {
    id: 'metodo',
    heading: 'Atención pensada alrededor de tus tiempos',
    ctaLabel: 'Agendar diagnóstico',
    whatsappMessage:
      'Hola Aura Estética, me gustaría agendar la consulta inicial de diagnóstico.',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico inicial y escucha',
        description:
          'Comenzamos con una evaluación detallada de tu biotipo cutáneo, tus hábitos diarios y los objetivos concretos que buscás lograr sin apuros.',
      },
      {
        number: '02',
        title: 'Plan de tratamiento a medida',
        description:
          'Seleccionamos combinaciones de aparatología y principios activos acordes a la sensibilidad de tu piel y la época del año.',
      },
      {
        number: '03',
        title: 'Resultados progresivos y sostenibles',
        description:
          'Priorizamos protocolos respetuosos con la barrera cutánea para que notes una piel luminosa, firme y equilibrada sesión tras sesión.',
      },
    ],
  },

  pillars: {
    id: 'espacio',
    heading: 'Confort clínico y calidez artesanal',
    items: [
      {
        badge: 'NUESTROS ESPECIALISTAS',
        title: 'Cosmiatras y terapeutas con formación clínica',
        image:
          'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=85',
        alt: 'Especialista realizando maniobras faciales de precisión',
      },
      {
        badge: 'TECNOLOGÍA Y PRODUCTOS',
        title: 'Activos dermocosméticos de alta pureza',
        image:
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85',
        alt: 'Frasco de crema dermocosmética sobre luz cálida',
      },
      {
        badge: 'NUESTRO ESPACIO',
        title: 'Gabinetes privados diseñados para desconectar',
        image:
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
        alt: 'Gabinete minimalista con toallas de algodón y luz tenue',
      },
    ],
  },

  metrics: {
    heading: 'Experiencias respaldadas por constancia',
    items: [
      { number: '01', value: '+4.500', label: 'sesiones realizadas' },
      { number: '02', value: '9 años', label: 'de trayectoria profesional' },
      { number: '03', value: '98%', label: 'de pacientes que regresan' },
      { number: '04', value: '24', label: 'protocolos personalizados' },
      { number: '05', value: '60 min', label: 'de atención sin esperas' },
    ],
  },

  bannerCTA: {
    heading: 'Una piel sana refleja cómo elegís cuidarte',
    quote:
      'El tiempo que le dedicás hoy a tu piel se convierte en la luminosidad que llevás mañana',
    ctaLabel: 'Reservar sesión',
    whatsappMessage:
      'Hola Aura Estética, quiero reservar una sesión para cuidar mi piel.',
    backgroundImage:
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1800&q=85',
    backgroundAlt: 'Luz cálida orgánica en tonos terracota y ámbar',
  },

  splitFeature: {
    heading: 'Textura uniforme y vitalidad en cada visita',
    description:
      'Combinamos maniobras manuales de drenaje con aparatología de última generación para restaurar la hidratación profunda, suavizar líneas de expresión y devolver elasticidad natural.',
    ctaLabel: 'Consultar disponibilidad',
    whatsappMessage:
      'Hola Aura Estética, quisiera consultar disponibilidad de turnos para esta semana.',
    image:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Piel radiante envuelta en tela de lino natural',
  },

  treatmentsMenu: {
    id: 'carta',
    heading: 'Carta de tratamientos y valores',
    ctaLabel: 'Consultar carta completa',
    whatsappMessage:
      'Hola Aura Estética, me gustaría recibir asesoramiento sobre la carta de tratamientos.',
    items: [
      {
        number: '01',
        name: 'Terapia facial hidratante',
        subtitle: 'Ácido hialurónico y velo de colágeno',
        tag: '$42.000',
      },
      {
        number: '02',
        name: 'Limpieza profunda + extracción',
        subtitle: 'Punta de diamante y alta frecuencia',
        tag: '$38.000',
      },
      {
        number: '03',
        name: 'Microneedling con dermapen',
        subtitle: 'Inducción de colágeno y vitaminas',
        tag: '$65.000',
      },
      {
        number: '04',
        name: 'Peeling renovador enzimático',
        subtitle: 'Luminosidad y unificación de tono',
        tag: '$45.000',
      },
      {
        number: '05',
        name: 'Radiofrecuencia tensora facial',
        subtitle: 'Firmeza y definición del óvalo',
        tag: '$52.000',
      },
      {
        number: '06',
        name: 'Masaje lifting escultor',
        subtitle: 'Maniobras miofasciales y drenaje',
        tag: '50 min',
      },
      {
        number: '07',
        name: 'Contorno de ojos descongestivo',
        subtitle: 'Péptidos y crioterapia localizada',
        tag: '$32.000',
      },
      {
        number: '08',
        name: 'Drenaje linfático corporal',
        subtitle: 'Método manual suave integral',
        tag: '60 min',
      },
      {
        number: '09',
        name: 'Tratamiento espalda purificante',
        subtitle: 'Higiene profunda e hidratación',
        tag: '$48.000',
      },
      {
        number: '10',
        name: 'Ritual Aura completo',
        subtitle: 'Facial personalizado + masaje descontracturante',
        tag: 'Consultar',
      },
    ],
  },

  testimonials: {
    id: 'testimonios',
    heading: 'La experiencia de quienes nos eligen',
    items: [
      {
        quote:
          'Desde la primera consulta sentí una atención súper cálida y profesional, sin intentar venderme cosas innecesarias. Mi piel cambió por completo en tres sesiones.',
        author: 'Camila Méndez',
        service: 'Paciente de Terapia Facial',
        image:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
        alt: 'Retrato natural de Camila Méndez',
      },
      {
        quote:
          'El espacio transmite una paz increíble apenas entrás. Hago limpieza profunda y masaje lifting todos los meses y salgo renovada por dentro y por fuera.',
        author: 'Valeria Rossi',
        service: 'Paciente de Ritual Facial',
        image:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85',
        alt: 'Retrato natural de Valeria Rossi',
      },
      {
        quote:
          'Tengo piel sensible y siempre me daba miedo probar tratamientos nuevos. Acá evaluaron mi rostro con mucha paciencia y encontraron el protocolo justo.',
        author: 'Lucía Ferreyra',
        service: 'Paciente de Renovación Suave',
        image:
          'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85',
        alt: 'Retrato natural de Lucía Ferreyra',
      },
    ],
  },

  faq: {
    id: 'preguntas',
    heading: 'Todo sobre nuestros tratamientos y atención',
    items: [
      {
        question: '¿Cómo sé qué tratamiento es el adecuado para mi piel?',
        answer:
          'En tu primera visita realizamos una evaluación cosmetológica personalizada para conocer el estado actual de tu piel y recomendarte el protocolo ideal.',
      },
      {
        question: '¿Los tratamientos son aptos para pieles sensibles o con rosácea?',
        answer:
          'Sí. Contamos con líneas dermocosméticas hipoalergénicas y protocolos descongestivos específicos para pieles reactivas o sensibilizadas.',
      },
      {
        question: '¿Cuánto dura cada sesión en gabinete?',
        answer:
          'La mayoría de nuestros protocolos faciales y corporales tienen una duración de entre 50 y 75 minutos, respetando tiempos reales sin apuros.',
      },
      {
        question: '¿Qué productos utilizan durante los protocolos?',
        answer:
          'Trabajamos exclusivamente con laboratorios dermocosméticos certificados, libres de parabenos agresivos y formulados con activos de alta biodisponibilidad.',
      },
      {
        question: '¿Cuándo empiezo a notar los primeros resultados?',
        answer:
          'Desde la primera sesión vas a notar la piel más hidratada, luminosa y descansada. Los cambios estructurales se consolidan entre la tercera y cuarta visita.',
      },
      {
        question: '¿Necesito tiempo de recuperación después de una sesión?',
        answer:
          'No. Nuestros tratamientos no son invasivos y te permiten retomar tu rutina habitual inmediatamente, aplicando siempre protector solar.',
      },
      {
        question: '¿Con cuánta anticipación debo reservar mi turno?',
        answer:
          'Recomendamos escribirnos por WhatsApp con 48 a 72 horas de anticipación, especialmente si buscás horarios después de las 17:00 hs o sábados.',
      },
      {
        question: '¿Qué medios de pago aceptan en el centro?',
        answer:
          'Aceptamos transferencia bancaria, tarjetas de débito, tarjetas de crédito y efectivo en gabinete.',
      },
    ],
  },

  footer: {
    closingBanner: {
      heading: 'Revelá tu luminosidad natural',
      subtitle:
        'Tratamientos personalizados diseñados para que tu piel se sienta fresca, equilibrada y saludable en cada visita.',
      ctaLabel: 'Reservar turno por WhatsApp',
      whatsappMessage:
        'Hola Aura Estética, quiero reservar mi turno.',
      backgroundImage:
        'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1800&q=85',
      backgroundAlt: 'Luz cálida difusa con tonos botánicos',
    },
    description: 'Cuidado consciente para la salud y belleza duradera de tu piel.',
    copyright: '© 2026 Aura Estética & Spa. Todos los derechos reservados.',
  },
};
