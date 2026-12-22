import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'aalm-v2',
  updatedAt: '2026-12-22T22:00:00.000Z',
  theme: {
    primaryColor: '#C4C67F',
    primaryDarkColor: '#B0B268',
    accentColor: '#C4C67F',
    lightGreenColor: '#B1BA9E',
    darkSurfaceColor: '#202921',
    darkCardColor: '#29342B',
  },
  business: {
    businessName: 'All American Land Management LLC',
    shortName: 'All American Land',
    brandMonogram: 'AALM',
    ownerName: 'Brandon Barnes',
    assistantName: 'Eva',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Management',
      es: 'Triturado Forestal y Manejo de Terrenos',
    },
    cityState: 'Seffner & Central Florida',
    serviceArea:
      'Hillsborough, Pasco, Polk, Sumter & Hernando Counties (Seffner, Tampa, Brandon, Valrico, Plant City, Zephyrhills, Dade City, Wesley Chapel & Bushnell)',
    serviceCities: [
      'Seffner, FL',
      'Tampa, FL',
      'Plant City, FL',
      'Brandon, FL',
      'Dade City, FL',
      'Zephyrhills, FL',
      'Wesley Chapel, FL',
    ],
    phone: '(813) 669-3821',
    phoneHref: 'tel:+18136693821',
    email: '',
    operatingHours: {
      en: 'Mon–Sun by Appointment · Free Estimates',
      es: 'Lun–Dom con Cita · Estimados Gratis',
    },
    googleRating: 5.0,
    googleReviewCount: 27,
    googleRatingLabel: {
      en: '5.0 Stars · 27 Verified Google Reviews',
      es: '5.0 Estrellas · 27 Reseñas Verificadas en Google',
    },
    logoUrl: '/assets/aalm/logo.jpg',
    heroImageUrl: '/assets/aalm/hero-clearing.jpg',
    assistantAvatarUrl: '/assets/aalm/eva-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, field edge or fence-line clearing',
        subtitleEs: 'Lote residencial, borde de campo o línea de cerca',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre forestry mulching or invasive removal',
        subtitleEs: 'Triturado forestal o retiro de invasivas (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre mulching, forest enhancement or cleanup',
        subtitleEs: 'Triturado completo o mejora forestal de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Ranch, pasture perimeter or commercial parcel clearing',
        subtitleEs: 'Rancho, perímetro de pastizal o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Farms, timberland & large tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Field Edges',
        labelEs: 'Maleza Ligera y Bordes de Campo',
        descriptionEn: 'Overgrown grass, briars, small saplings & field-edge regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes y bordes de campo invadidos',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Invasives & Scrub',
        labelEs: 'Invasivas Medias y Matorral',
        descriptionEn: 'Saw palmetto, invasive species, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Palmetto, especies invasoras, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Understory & Overgrowth',
        labelEs: 'Sotobosque Pesado y Maleza Densa',
        descriptionEn: 'Thick oak & pine understory, dense invasive thickets & wooded tracts',
        descriptionEs: 'Robles y pinos densos, matorral invasivo y lotes muy cubiertos',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'field-edge',
        icon: 'shovel',
        price: 450,
        labelEn: 'Field Edge & Fence-Line Pushback',
        labelEs: 'Retroceso de Bordes de Campo y Cercas',
        descriptionEn: 'Push encroaching brush back cleanly along pastures, fences & gates',
        descriptionEs: 'Despeja bordes de pastizales, linderos, cercas y portones',
      },
      {
        id: 'trails',
        icon: 'disc',
        price: 500,
        labelEn: 'Access Lanes & Trail Cutting',
        labelEs: 'Caminos de Acceso y Senderos',
        descriptionEn: 'Cut wide, drivable corridors through woods, palmetto & acreage',
        descriptionEs: 'Abre caminos amplios y transitables entre bosque y palmettos',
      },
      {
        id: 'excavation',
        icon: 'wrench',
        price: 750,
        labelEn: 'Light Grading & Site Preparation',
        labelEs: 'Nivelación Ligera y Preparación de Sitio',
        descriptionEn: 'Excavating, pad smoothing, drainage contours & access shaping',
        descriptionEs: 'Excavación, nivelación de áreas, drenaje y preparación de acceso',
      },
      {
        id: 'cleanup',
        icon: 'truck',
        price: 600,
        labelEn: 'Debris Cleanup & Final Finish',
        labelEs: 'Limpieza de Escombros y Acabado Final',
        descriptionEn: 'Leave your forest, field, or lot neat, open & ready for use',
        descriptionEs: 'Deja tu bosque, campo o lote limpio, abierto y listo para usar',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Excavating & Forestry Mulching · Seffner & Central Florida',
        es: 'Excavación y Triturado Forestal · Seffner y Florida Central',
      },
      licensedLabel: {
        en: 'FL LLC #L23000298723 · 3+ Years',
        es: 'FL LLC #L23000298723 · 3+ Años',
      },
      spanishBadge: {
        en: '5.0★ (27 Google Reviews)',
        es: '5.0★ (27 Reseñas en Google)',
      },
      subheadline: {
        en: 'We provide safe and professional land management services to enhance your forest, remove invasives, and clear back field edges—powered by high-flow Takeuchi TL12V2 forestry mulching across Hillsborough, Pasco, Polk, and Sumter Counties.',
        es: 'Ofrecemos servicios seguros y profesionales de manejo de terrenos para mejorar tu bosque, eliminar especies invasoras y despejar bordes de campo con equipo Takeuchi TL12V2 de alto flujo en Hillsborough, Pasco, Polk y Sumter.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call',
        es: 'Llamar',
      },
      serviceAreaPrefix: {
        en: 'Serving Central Florida & Tampa Bay',
        es: 'Sirviendo a Florida Central y Tampa Bay',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell All American Land Management LLC about your property to schedule a walkthrough and honest quote.',
        es: 'Cuéntale a All American Land Management LLC sobre tu propiedad para agendar una visita y cotización clara.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Walkthroughs',
        es: 'Presupuesto Transparente · Visitas Gratis',
      },
      title: {
        en: 'Land Management Lot Estimator',
        es: 'Calculadora de Manejo de Terrenos',
      },
      subtitle: {
        en: 'Estimate a preliminary ballpark range for forestry mulching, invasive species removal, field-edge clearing, or excavating prep in Central Florida.',
        es: 'Obtén un rango preliminar para triturado forestal, retiro de invasivas, bordes de campo o preparación con excavación en Florida Central.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed after evaluating your property on-site.',
        es: 'Valores preliminares de referencia. El precio final se confirma tras evaluar tu propiedad en sitio.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range to All American Land Management LLC to schedule your free on-site walkthrough.',
        es: 'Envía este estimado preliminar a All American Land Management LLC para agendar tu visita gratis en sitio.',
      },
    },
    calendar: {
      kicker: {
        en: 'Property Walkthroughs',
        es: 'Visitas al Terreno',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Estimado Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a preferred window so our team can walk your property in Seffner, Tampa, Plant City, Dade City, Zephyrhills, or surrounding counties.',
        es: 'Elige un horario para que nuestro equipo visite tu propiedad en Seffner, Tampa, Plant City, Dade City, Zephyrhills o condados vecinos.',
      },
    },
    services: {
      kicker: {
        en: 'Safe & Professional Land Management',
        es: 'Manejo Seguro y Profesional de Terrenos',
      },
      title: {
        en: 'Forestry Mulching, Invasives & Excavating',
        es: 'Mulching Forestal, Invasivas y Excavación',
      },
      subtitle: {
        en: 'Equipped with a Takeuchi TL12V2 High-Flow track loader and heavy-duty Vail forestry mulcher head—enhancing forests and reclaiming overgrown fields without stripping topsoil.',
        es: 'Equipados con un cargador sobre orugas Takeuchi TL12V2 High-Flow y trituradora forestal Vail de alto rendimiento: mejoramos bosques y recuperamos campos sin remover la tierra fértil.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Equipment & Field Work · Central Florida',
        es: 'Equipo y Trabajos de Campo · Florida Central',
      },
      title: {
        en: 'All American Land Management in Action',
        es: 'All American Land Management en Acción',
      },
      subtitle: {
        en: 'See our Takeuchi TL12V2 High-Flow with Vail forestry mulcher alongside forest enhancement, invasive clearing, and clean field-edge results.',
        es: 'Conoce nuestro equipo Takeuchi TL12V2 High-Flow con trituradora Vail junto a resultados de mejora forestal, retiro de invasivas y despeje de bordes de campo.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified Google Business Profile · Central Florida',
        es: 'Perfil Verificado en Google · Florida Central',
      },
      title: {
        en: '5.0-Star Rated Land Management',
        es: 'Calificación 5.0 Estrellas en Google',
      },
      subtitle: {
        en: 'Rated 5.0 out of 5 across 27 verified Google reviews from homeowners, ranchers, and landowners across Central Florida.',
        es: 'Calificados con 5.0 de 5 en 27 reseñas verificadas de Google por propietarios, rancheros y dueños de terrenos en Florida Central.',
      },
      leaveReviewNote: {
        en: 'All American Land Management LLC · 811 Garden Oaks Square, Seffner, FL 33584 · FL LLC #L23000298723 (Est. 2023).',
        es: 'All American Land Management LLC · 811 Garden Oaks Square, Seffner, FL 33584 · FL LLC #L23000298723 (Desde 2023).',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching & Excavating FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Straight answers about our Central Florida service area, Takeuchi TL12V2 equipment, invasive species removal, and free estimates.',
        es: 'Respuestas claras sobre nuestra cobertura en Florida Central, equipo Takeuchi TL12V2, retiro de especies invasoras y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'All American Land Management LLC — Safe and professional forestry mulching, forest enhancement, invasive removal, field-edge clearing & excavating across Central Florida.',
        es: 'All American Land Management LLC — Triturado forestal seguro y profesional, mejora de bosques, retiro de invasivas, bordes de campo y excavación en Florida Central.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Eva with All American Land Management LLC. Ask me about forestry mulching, invasive species removal, clearing back field edges, or book a free on-site estimate!",
      welcomeEs:
        '¡Hola! Soy Eva de All American Land Management LLC. Pregúntame sobre triturado forestal, retiro de invasivas, bordes de campo o agenda tu estimado gratis en sitio.',
      extraInstructions:
        'You are Eva, the friendly bilingual virtual assistant for All American Land Management LLC — an active Florida LLC (Sunbiz #L23000298723, filed June 21, 2023; 3+ years in business; USDOT #4252705) with principal address at 811 Garden Oaks Square, Seffner, FL 33584 (Hillsborough County). Owner/Operator: Brandon Barnes (Steven B. Barnes). Direct Phone: (813) 669-3821. Google Profile: https://maps.app.goo.gl/i13GxympCfhyNm29A (5.0 stars, 27 verified Google reviews, category: Excavating contractor). Facebook Page: https://www.facebook.com/profile.php?id=61564857916562. Equipment: Takeuchi TL12V2 High-Flow compact track loader equipped with a heavy-duty Vail forestry mulcher head. Core Mission: "We provide safe and professional land management services to enhance your forest, remove invasives, and clear back field edges." Core Services: Forestry Mulching, Forest Enhancement & Understory Thinning, Invasive Species & Brush Removal, Field-Edge & Fence-Line Pushback, Access Lanes & Trails, and Light Grading / Excavating Prep. Service Area: Hillsborough, Pasco, Polk, Sumter & Hernando Counties (Seffner, Tampa, Brandon, Valrico, Plant City, Dade City, Zephyrhills, Wesley Chapel & Bushnell). Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'disc',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal (Mulching)',
      summaryEn:
        'Safe, high-flow forestry mulching using our Takeuchi TL12V2 and Vail mulcher head—turning dense brush, saplings, and overgrowth into a protective natural mulch carpet without disturbing topsoil.',
      summaryEs:
        'Triturado forestal de alto flujo con nuestro Takeuchi TL12V2 y cabezal Vail: convertimos maleza, brotes y matorral denso en mulch natural sin dañar la tierra fértil.',
      highlightsEn: [
        'Takeuchi TL12V2 High-Flow + Vail mulcher',
        'No burn piles or expensive debris hauling',
        'Protects topsoil & reduces erosion',
      ],
      highlightsEs: [
        'Takeuchi TL12V2 High-Flow + trituradora Vail',
        'Sin quemas ni costos de acarreo',
        'Protege la tierra fértil y evita erosión',
      ],
    },
    {
      id: 'forest-enhancement',
      number: '02',
      icon: 'trees',
      titleEn: 'Forest Enhancement & Thinning',
      titleEs: 'Mejora Forestal y Raleo Selectivo',
      summaryEn:
        'Enhance the health, beauty, and visibility of your woodland by selectively thinning crowded understory while preserving mature oaks, pines, and wildlife habitat.',
      summaryEs:
        'Mejora la salud, estética y visibilidad de tu bosque raleando el sotobosque cerrado mientras conservamos robles maduros, pinos y el hábitat natural.',
      highlightsEn: [
        'Opens clean sightlines beneath mature canopy',
        'Improves air flow & long-term tree health',
        'Ideal for estates, acreage & timberland',
      ],
      highlightsEs: [
        'Abre visibilidad limpia bajo dosel maduro',
        'Mejora la circulación y salud de los árboles',
        'Ideal para fincas, ranchos y bosques',
      ],
    },
    {
      id: 'invasive-removal',
      number: '03',
      icon: 'wheat',
      titleEn: 'Invasive Species & Brush Removal',
      titleEs: 'Retiro de Invasivas y Maleza Densa',
      summaryEn:
        'Reclaim overgrown land choked by invasive brush, vines, Brazilian pepper, saw palmetto, and tangled thickets—restoring safe, accessible ground quickly.',
      summaryEs:
        'Recupera terrenos invadidos por maleza, enredaderas, especies invasoras y palmetto espeso, restaurando un suelo seguro y accesible en poco tiempo.',
      highlightsEn: [
        'Targets invasive thickets & saw palmetto',
        'Stops undergrowth from taking over pastures',
        'Clean, even mulched ground-level finish',
      ],
      highlightsEs: [
        'Elimina especies invasoras y palmetto',
        'Frena el avance de maleza sobre pastizales',
        'Acabado uniforme a ras de suelo',
      ],
    },
    {
      id: 'field-edges',
      number: '04',
      icon: 'layers',
      titleEn: 'Field-Edge & Fence-Line Clearing',
      titleEs: 'Bordes de Campo y Líneas de Cerca',
      summaryEn:
        'Clear back encroaching treelines and brush along agricultural fields, pastures, property lines, and perimeter fencing so you keep every usable acre productive.',
      summaryEs:
        'Despeja bordes invadidos a lo largo de campos, pastizales, linderos y cercas para aprovechar al máximo cada acre útil de tu propiedad.',
      highlightsEn: [
        'Reclaims lost pasture & crop perimeter',
        'Clean clearance along wood & wire fencing',
        'Prevents overhanging limbs & brush creep',
      ],
      highlightsEs: [
        'Recupera perímetros de pasto y cultivo',
        'Despeje limpio junto a cercas y linderos',
        'Evita ramas caídas e invasión de maleza',
      ],
    },
    {
      id: 'trails-access',
      number: '05',
      icon: 'shield',
      titleEn: 'Access Lanes & Trail Cutting',
      titleEs: 'Caminos de Acceso y Senderos',
      summaryEn:
        'Carve wide, drivable access trails, hunting lanes, survey corridors, and service paths cleanly through thick wooded properties and rural acreage.',
      summaryEs:
        'Abre senderos transitables, accesos para vehículos, corredores de topografía y caminos de servicio en propiedades rurales y boscosas.',
      highlightsEn: [
        'Wide corridors for trucks & equipment',
        'Survey line & utility access clearing',
        'Minimal soil disturbance during cutting',
      ],
      highlightsEs: [
        'Corredores amplios para vehículos y equipos',
        'Accesos para topografía y servicios',
        'Mínimo impacto sobre el terreno',
      ],
    },
    {
      id: 'excavating-prep',
      number: '06',
      icon: 'shovel',
      titleEn: 'Excavating & Site Preparation',
      titleEs: 'Excavación y Preparación de Terrenos',
      summaryEn:
        'Dependable Central Florida excavating contractor services including light grading, lot prep, debris cleanup, and preparing properties for fencing, barns, or new builds.',
      summaryEs:
        'Servicios confiables de excavación en Florida Central: nivelación ligera, preparación de lotes, limpieza de escombros y terrenos listos para cercas, graneros o construcción.',
      highlightsEn: [
        '5.0★ rated excavating contractor (27 reviews)',
        'Serving Hillsborough, Pasco, Polk & Sumter',
        'Call (813) 669-3821 for free estimates',
      ],
      highlightsEs: [
        'Contratista de excavación 5.0★ (27 reseñas)',
        'Servicio en Hillsborough, Pasco, Polk y Sumter',
        'Llama al (813) 669-3821 · Estimados gratis',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'aalm-equipment-01',
      url: '/assets/aalm/fb_profile.jpg',
      titleEn: 'Takeuchi TL12V2 High-Flow & Vail Mulcher',
      titleEs: 'Takeuchi TL12V2 High-Flow y Trituradora Vail',
      locationEn: 'Central Florida Fleet',
      locationEs: 'Equipo en Florida Central',
      captionEn:
        'Our own Takeuchi TL12V2 High-Flow compact track loader paired with a heavy-duty Vail forestry mulcher head—loaded and ready for rapid deployment across Tampa Bay and Central Florida.',
      captionEs:
        'Nuestro cargador sobre orugas Takeuchi TL12V2 High-Flow con trituradora forestal Vail de alto rendimiento, listo para trabajar en Tampa Bay y Florida Central.',
    },
    {
      id: 'aalm-work-02',
      url: '/assets/aalm/hero-clearing.jpg',
      titleEn: 'Open Acreage Forestry Mulching Finish',
      titleEs: 'Acabado de Triturado Forestal en Terreno Amplio',
      locationEn: 'Hillsborough / Pasco, FL',
      locationEs: 'Hillsborough / Pasco, FL',
      captionEn:
        'Clean mulched ground beneath mature Spanish-moss live oaks, leaving soil stabilized and fully walkable along the fence line.',
      captionEs:
        'Suelo limpio con mulch orgánico bajo robles maduros, dejando el terreno estable y transitable a lo largo de la cerca.',
    },
    {
      id: 'aalm-work-03',
      url: '/assets/aalm/mulcher-action.jpg',
      titleEn: 'Invasive Brush & Saw Palmetto Mulching',
      titleEs: 'Triturado de Invasivas y Saw Palmetto',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      captionEn:
        'High-powered drum mulcher chewing directly through dense Florida brush, tangled vines, and overgrown palmetto into fine ground-level wood chips.',
      captionEs:
        'Trituradora forestal trabajando directamente sobre maleza densa, enredaderas y palmetto, convirtiéndolos en astillas a nivel del suelo.',
    },
    {
      id: 'aalm-work-04',
      url: '/assets/aalm/forest-enhancement.jpg',
      titleEn: 'Selective Forest Enhancement & Understory',
      titleEs: 'Mejora Forestal Selectiva y Sotobosque',
      locationEn: 'Polk / Sumter Area, FL',
      locationEs: 'Área de Polk / Sumter, FL',
      captionEn:
        'Removing invasive understory while keeping healthy tall pines and live oaks standing proud—opening clean sightlines deep into the property.',
      captionEs:
        'Eliminando maleza invasiva mientras protegemos pinos altos y robles saludables, abriendo visibilidad limpia hacia el interior del bosque.',
    },
    {
      id: 'aalm-work-05',
      url: '/assets/aalm/field-edge.jpg',
      titleEn: 'Field-Edge Pushback & Pasture Fence Line',
      titleEs: 'Despeje de Borde de Campo y Cerca',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      captionEn:
        'Overgrown field edge pushed cleanly back along the ranch fence, reclaiming dry usable pasture space and protecting timber boundaries.',
      captionEs:
        'Borde de campo despejado con precisión junto a la cerca del rancho, recuperando área útil de pastizal y protegiendo los linderos.',
    },
  ],
  reviews: [
    {
      id: 'review-01',
      author: 'Lottie Barnes1123',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'These fellows did an excellent job severely trimming back two old big oak trees (that could fall on our house during next hurricane or any storm). Highly recommend. Very professional and talented!!',
      textEs:
        'Estos muchachos hicieron un excelente trabajo podando a fondo dos grandes robles antiguos (que podrían caer sobre nuestra casa en el próximo huracán o tormenta). Muy recomendados. ¡¡Muy profesionales y talentosos!!',
    },
    {
      id: 'review-02',
      author: 'Leah Cantu',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'All American land did tree removal and land clearing on my 3 acre property!! They got it done quickly and did an amazing job! I would recommend them time and time again for any land clearing needs!!!!',
      textEs:
        'All American Land hizo remoción de árboles y limpieza de terreno en mi propiedad de 3 acres. Lo hicieron rápido e hicieron un trabajo increíble. ¡Los recomendaría una y otra vez para cualquier necesidad de limpieza de terrenos!',
    },
    {
      id: 'review-03',
      author: 'Tara Howard',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Brandon is extremely knowledgeable, professional and reliable. My husband and I sustained an overwhelming amount of tree damage post-hurricane and thanks to All American, we have our yard back again. We can’t thank Brandon and his crew enough for their diligence and care with our home, and highly recommend them for your next job!',
      textEs:
        'Brandon es sumamente conocedor, profesional y confiable. Mi esposo y yo sufrimos muchísimos daños en árboles después del huracán y, gracias a All American, recuperamos nuestro patio. No podemos agradecer lo suficiente a Brandon y su equipo por su dedicación y cuidado con nuestro hogar.',
    },
    {
      id: 'review-04',
      author: 'Angela Spillis',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'So grateful to have chosen All American Land Management to do our cleanup up on our property!!! Super fast , reliable , quality work fairly priced. Wouldn’t use anyone else .',
      textEs:
        'Muy agradecida de haber elegido a All American Land Management para hacer la limpieza de nuestra propiedad. Súper rápidos, confiables, trabajo de calidad a un precio justo. No usaría a nadie más.',
    },
    {
      id: 'review-05',
      author: 'Gerson Herrera',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Brandon was very professional and knowledgeable about land management and equipment. He treated our property with respect and care as we also had cattle on the property while he was doing his work. He offered advice and knowledge beyond what was contracted and paid. We recommend All American Land Management to everybody.',
      textEs:
        'Brandon fue muy profesional y conocedor del manejo de terrenos y maquinaria. Trató nuestra propiedad con respeto y cuidado ya que también teníamos ganado en el terreno mientras trabajaba. Nos dio consejos y orientación más allá de lo contratado. Recomendamos a All American Land Management a todo el mundo.',
    },
    {
      id: 'review-06',
      author: 'Logan Armagost',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Had a great experience having my property regraded. Brandon was super professional and cordial throughout the entire process. He was very knowledgeable and willing to work patiently with me to make sure I was getting exactly what I wanted, and at a competitive price point. Would highly recommend :)',
      textEs:
        'Tuve una excelente experiencia nivelando mi propiedad. Brandon fue súper profesional y cordial durante todo el proceso. Fue muy conocedor y paciente para asegurarse de que obtuviera exactamente lo que quería y a un precio competitivo. Muy recomendado.',
    },
    {
      id: 'review-07',
      author: 'Lisa Kane',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Brandon did land clearing for me and from start to finish the lines of communication stayed open. He was honest friendly, knowledgeable, showed up as scheduled and finished on schedule. He went above and beyond my expectations! I would not hesitate to recommend Brandon for work and I will use him again. Call Brandon- you will not be disappointed!!',
      textEs:
        'Brandon hizo la limpieza de terreno para mí y de principio a fin la comunicación estuvo siempre abierta. Fue honesto, amable, conocedor, llegó según lo programado y terminó a tiempo. ¡Superó mis expectativas! Sin dudarlo lo recomiendo y volveré a contratarlo.',
    },
    {
      id: 'review-08',
      author: 'Jasmin Ayala',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I 100% highly recommend Brandon for any land clearing needs. Not only does he do a fantastic job, but he does so efficiently, he’s friendly and is thorough in his communication regarding the work to be done. He’s an honest guy so you’ll never have to worry about hidden charges as you’re kept in the loop 100%. After using another land clearing company in the past and being dissatisfied with the whole experience, hiring Brandon was a breath of fresh air. Thank you Brandon! Well be sure to use you for any future land clearing projects!!',
      textEs:
        'Recomiendo al 100% a Brandon para cualquier limpieza de terrenos. No solo hace un trabajo fantástico, sino que trabaja con eficiencia, es amable y muy claro explicando el trabajo a realizar. Es una persona honesta sin cargos ocultos. Después de una mala experiencia previa con otra empresa, contratar a Brandon fue un alivio total. ¡Gracias Brandon!',
    },
    {
      id: 'review-09',
      author: 'Travis Armstrong',
      location: 'Central Florida · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'ALL AMERICAN LAND MANAGEMENT DID AN AMAZING JOB ON CLEARING MY LAND DEFINITELY RECOMMEND USING HIS SERVICES BRANDON IS A STAND UP MAN STRAIGHT SHOOTER HONEST AND ETHICAL AND MOST OF ALL HARD WORKING. I HIGHLY RECOMMEND THIS COMPANY FOR ALL YOUR LAND CLEARING NEEDS .',
      textEs:
        'ALL AMERICAN LAND MANAGEMENT HIZO UN TRABAJO INCREÍBLE LIMPIANDO MI TERRENO. DEFINITIVAMENTE RECOMIENDO SUS SERVICIOS; BRANDON ES UN HOMBRE ÍNTEGRO, DIRECTO, HONESTO, ÉTICO Y SOBRE TODO MUY TRABAJADOR. RECOMIENDO AMPLIAMENTE ESTA EMPRESA PARA TODA LIMPIEZA DE TERRENOS.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does All American Land Management LLC serve?',
      questionEs: '¿Qué zonas atiende All American Land Management LLC?',
      answerEn:
        'We are based in Seffner, FL (811 Garden Oaks Square, 33584) and serve Hillsborough, Pasco, Polk, Sumter, and Hernando Counties—including Tampa, Brandon, Valrico, Plant City, Dade City, Zephyrhills, Wesley Chapel, and Bushnell.',
      answerEs:
        'Estamos ubicados en Seffner, FL (811 Garden Oaks Square, 33584) y atendemos los condados de Hillsborough, Pasco, Polk, Sumter y Hernando, incluyendo Tampa, Brandon, Valrico, Plant City, Dade City, Zephyrhills, Wesley Chapel y Bushnell.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'How does forestry mulching enhance my forest without damaging topsoil?',
      questionEs: '¿Cómo mejora mi bosque el triturado forestal sin dañar la tierra?',
      answerEn:
        'Forestry mulching grinds invasive brush, saplings, and overgrown vegetation directly at ground level into a protective organic mulch blanket. Healthy mature oaks and pines stay intact, topsoil stays in place, and there are no burn piles or hauling fees.',
      answerEs:
        'El triturado forestal muele maleza invasora y vegetación cerrada a ras del suelo formando una capa orgánica protectora. Los robles y pinos maduros se conservan, la tierra fértil no se remueve y no hay quemas ni costos de acarreo.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment does your crew operate?',
      questionEs: '¿Qué equipo opera su cuadrilla?',
      answerEn:
        'We run a Takeuchi TL12V2 High-Flow compact track loader paired with a heavy-duty Vail forestry mulcher head—built for safe, efficient invasive removal, understory thinning, and field-edge clearing.',
      answerEs:
        'Operamos un cargador compacto sobre orugas Takeuchi TL12V2 High-Flow equipado con una trituradora forestal Vail de alta resistencia, ideal para retirar invasivas, mejorar bosques y despejar bordes de campo.',
    },
    {
      id: 'faq-reviews',
      questionEn: 'Are you licensed, experienced, and well-reviewed?',
      questionEs: '¿Tienen experiencia, registro activo y buenas reseñas?',
      answerEn:
        'Yes! All American Land Management LLC is an active Florida LLC (#L23000298723, filed June 2023) with 3+ years in business and a 5.0-star rating across 27 verified Google reviews.',
      answerEs:
        '¡Sí! All American Land Management LLC es una LLC activa de Florida (#L23000298723, registrada en junio de 2023) con más de 3 años de experiencia y calificación de 5.0 estrellas en 27 reseñas verificadas en Google.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How do I schedule a free on-site estimate?',
      questionEs: '¿Cómo solicito un estimado gratis en sitio?',
      answerEn:
        'Call us directly at (813) 669-3821, book a walkthrough right here using the online calendar, chat with Eva our virtual assistant, or send us a message on Facebook.',
      answerEs:
        'Llámanos directamente al (813) 669-3821, agenda una visita aquí mismo en el calendario, habla con Eva nuestra asistente virtual o escríbenos por Facebook.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
