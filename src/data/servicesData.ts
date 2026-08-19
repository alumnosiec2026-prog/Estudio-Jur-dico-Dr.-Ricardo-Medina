import { ServiceItem, LegalCredential, FaqItem } from '../types';

export const LAWYER_INFO = {
  name: "Dr. Ricardo Medina",
  title: "Abogado Comercial y Corporativo",
  experience: "+18 años de trayectoria",
  subhead: "Asesoramiento legal integral y estratégico para empresas, pymes, startups y directores societarios en Argentina y el exterior.",
  bio: "Especialista en Derecho Comercial y Societario con más de 18 años asistiendo a compañías nacionales e internacionales en constitución de sociedades, estructuración de contratos de alta complejidad, fusiones & adquisiciones, trámites ante la Inspección General de Justicia (IGJ) y protección de activos intangibles.",
  matriculas: [
    {
      institution: "Colegio Público de Abogados de la Capital Federal (CPACF)",
      registration: "T° 123 F° 456",
      jurisdiction: "Ciudad Autónoma de Buenos Aires (Nacional)",
      code: "CPACF T° 123 F° 456",
      icon: "Scroll"
    },
    {
      institution: "Colegio de Abogados de La Plata (CALP)",
      registration: "Legajo 78.934",
      jurisdiction: "Provincia de Buenos Aires",
      code: "CALP 78.934",
      icon: "Award"
    }
  ],
  contact: {
    address: "Av. Corrientes 1234, Piso 7, CABA",
    addressShort: "Av. Corrientes 1234, CABA",
    phoneDisplay: "+54 11 1234-5678",
    phoneSecondary: "011 5678-1234",
    whatsappRaw: "5491112345678",
    email: "dr.medina@estudiomedina.com",
    hours: "Lunes a Viernes de 9:00 a 18:00 hs",
    googleMapsUrl: "https://maps.google.com/?q=Av.+Corrientes+1234,+CABA"
  },
  stats: [
    { value: "+18", label: "Años de Trayectoria", helper: "Especialista en Derecho Comercial" },
    { value: "+450", label: "Sociedades Constituidas", helper: "SRL, SA, SAS y Sucursales" },
    { value: "+1.200", label: "Contratos Redactados", helper: "Distribución, Franquicias y M&A" },
    { value: "100%", label: "Atención Personalizada", helper: "Trato directo con el titular" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "constitucion",
    title: "Constitución de Sociedades",
    tagline: "Estructuración jurídica a medida desde la idea hasta el inicio operativo",
    badge: "Alta demanda",
    iconName: "Building2",
    timeframe: "7 a 15 días hábiles",
    category: "societario",
    description: "Ofrecemos asesoramiento completo para la creación de tu empresa: elección del tipo societario ideal (SRL, SA, SAS), redacción del contrato social, inscripción ante la IGJ/RPC y habilitaciones.",
    bullets: [
      "Redacción a medida del contrato social y estatuto",
      "Inscripción ante la IGJ (Inspección General de Justicia) o RPC",
      "Obtención de CUIT societario y habilitaciones fiscales",
      "Rubricación digital y física de libros societarios obligatorios"
    ],
    fullDetail: "La correcta elección del tipo societario y la redacción precisa de las cláusulas de gobierno corporativo evitan futuros conflictos entre socios y optimizan la carga impositiva. Realizamos el trámite de punta a punta con modalidad presencial o 100% remota.",
    requirements: [
      "DNI y CUIT/CUIL de los socios y miembros del órgano de administración",
      "Propuesta de 3 denominaciones sociales para reserva de nombre",
      "Definición del objeto social, capital inicial y distribución de cuotas/acciones",
      "Determinación de la sede social en CABA o Provincia de Buenos Aires"
    ],
    steps: [
      "Consulta inicial de encuadre legal y societario",
      "Reserva de denominación y redacción de estatuto social",
      "Firma certificada ante escribano o digital",
      "Ingreso y seguimiento de expediente ante IGJ / RPC",
      "Publicación en Boletín Oficial y obtención de CUIT AFIP/ARBA"
    ],
    deliverables: [
      "Testimonio inscripto con número correlativo IGJ",
      "Constancia de CUIT e inscripción tributaria",
      "Libros de Actas, Registro de Accionistas/Socios y Diario rubricados",
      "Informe de cumplimiento normativo inicial"
    ]
  },
  {
    id: "contratos",
    title: "Contratos Comerciales",
    tagline: "Blindaje contractual riguroso para operaciones y alianzas estratégicas",
    badge: "Modelos a medida",
    iconName: "FileText",
    timeframe: "48 a 72 hs hábiles",
    category: "contratos",
    description: "Elaboramos y revisamos todo tipo de contratos comerciales: distribución, agencia, franquicias, licencias, acuerdos de confidencialidad (NDA) y due diligence contractual.",
    bullets: [
      "Contratos de distribución, agencia y suministro mercantil",
      "Acuerdos de confidencialidad (NDA) y no competencia",
      "Contratos de franquicia, licencia de software y propiedad intelectual",
      "Due diligence contractual preventivo y resolución de contingencias"
    ],
    fullDetail: "Un contrato comercial sólido previene litigios onerosos, delimita responsabilidades, fija jurisdicciones competentes y asegura los mecanismos de rescisión y cobro. Redactamos cláusulas claras, equilibradas y jurídicamente blindadas.",
    requirements: [
      "Borrador de bases comerciales o términos del negocio pactado",
      "Identificación societaria y poderes de los firmantes",
      "Descripción de las prestaciones, plazos y esquemas de remuneración",
      "Condiciones de exclusividad o confidencialidad requeridas"
    ],
    steps: [
      "Análisis de la operación comercial y mapa de riesgos legales",
      "Redacción del primer borrador con cláusulas de protección patrimonial",
      "Revisión interactiva con el cliente y contraparte",
      "Cierre de versión definitiva y protocolo de firma"
    ],
    deliverables: [
      "Instrumento contractual definitivo con anexos operativos",
      "Dictamen de riesgos legales y recomendaciones de ejecución",
      "Modelos de adendas para futuras modificaciones"
    ]
  },
  {
    id: "fusiones",
    title: "Fusiones & Adquisiciones (M&A)",
    tagline: "Asesoramiento estratégico en compraventa de empresas y activos corporativos",
    badge: "Cross-border & Local",
    iconName: "Handshake",
    timeframe: "A coordinar según proyecto",
    category: "societario",
    description: "Asesoramiento integral en operaciones de M&A: due diligence legal, estructuración de la transacción, redacción de contratos de compraventa de acciones/fondos de comercio y autorizaciones regulatorias.",
    bullets: [
      "Due diligence legal integral (societario, contractual, laboral y fiscal)",
      "Estructuración de la operación (Asset Deal vs. Share Deal)",
      "Redacción de SPA (Share Purchase Agreement), SHA y garantías (Escrow)",
      "Gestión de autorizaciones regulatorias y defensa de la competencia (Antitrust)"
    ],
    fullDetail: "Las operaciones de compraventa de compañías exigen un control exhaustivo de pasivos ocultos y una precisa arquitectura de garantías. Guiamos a compradores y vendedores con estricta reserva profesional y rigor técnico.",
    requirements: [
      "Carta de intención (LOI) o Memorando de Entendimiento (MOU)",
      "Acceso al Data Room virtual para auditoría legal de la empresa objetivo",
      "Estados contables e historial de actas societarias de los últimos ejercicios"
    ],
    steps: [
      "Firma de NDA y suscripción de Carta de Intención",
      "Auditoría legal profunda (Due Diligence Report)",
      "Negociación y redacción de contratos principales y de garantía",
      "Closing formal y transferencias de titularidad accionaria"
    ],
    deliverables: [
      "Informe exhaustivo de Due Diligence con matriz de riesgos",
      "Contrato de Compraventa de Acciones / Cuotas (SPA)",
      "Pacto de Accionistas (Shareholders' Agreement)",
      "Inscripciones registrales de transferencias"
    ]
  },
  {
    id: "marcas",
    title: "Registro de Marcas y Patentes",
    tagline: "Protección integral de tu propiedad intelectual e identidad de marca ante INPI",
    badge: "Protección integral",
    iconName: "ShieldCheck",
    timeframe: "Búsqueda en 24 hs · Trámite oficial",
    category: "marcas",
    description: "Protección de tu propiedad intelectual: búsqueda de antecedentes de viabilidad, solicitud de registro ante el INPI, custodia de marcas, contestación de oposiciones y contratos de cesión o franquicia.",
    bullets: [
      "Búsqueda fonética y gramatical previa de antecedentes",
      "Solicitud de registro de marca denominativa, mixta o figurativa",
      "Vigilancia marcaria activa y defensa contra oposiciones de terceros",
      "Contratos de transferencia, cesión y licencias de uso marcario"
    ],
    fullDetail: "Registrar tu marca te otorga el derecho exclusivo de uso comercial por 10 años renovables en todo el territorio argentino, evitando que competidores utilicen tu nombre, logo o reputación en el mercado.",
    requirements: [
      "Denominación de la marca y/o archivo del logotipo en alta resolución",
      "Datos del titular (persona física o sociedad comercial)",
      "Definición de las clases del Nomenclador Internacional de Niza (productos o servicios)"
    ],
    steps: [
      "Informe preliminar de factibilidad en base de datos INPI",
      "Clasificación arancelaria y presentación digital de la solicitud",
      "Publicación oficial en el Boletín de Marcas",
      "Seguimiento del período de oposiciones y examen de fondo",
      "Emisión del Título de Propiedad Marcaria"
    ],
    deliverables: [
      "Informe técnico de viabilidad previa",
      "Constancia de presentación oficial con número de acta INPI",
      "Título de concesión de marca con vigencia de 10 años"
    ]
  },
  {
    id: "igj",
    title: "Trámites ante la IGJ",
    tagline: "Gestión experta ante la Inspección General de Justicia y Registros Públicos",
    badge: "Gestión directa CABA",
    iconName: "FileCheck",
    timeframe: "Urgente o trámite ordinario",
    category: "societario",
    description: "Gestionamos todo tipo de presentaciones ante la Inspección General de Justicia: adecuación de estatutos, designación de directores/gerentes (Art. 60), aumentos de capital, transformaciones y rúbrica de libros.",
    bullets: [
      "Inscripción de designación y renuncia de autoridades (Art. 60 LGS)",
      "Adecuación estatutaria, cambio de sede social y objeto social",
      "Aumentos y reducciones de capital social con reforma de estatuto",
      "Transformación, fusión, escisión societaria y cancelación registral"
    ],
    fullDetail: "Mantener los registros societarios actualizados ante la IGJ es indispensable para operar con entidades bancarias, participar en licitaciones y proteger la responsabilidad personal de directores y socios.",
    requirements: [
      "Estatuto vigente e historial de reformas societarias",
      "Libro de actas con la transcripción de la asamblea o reunión de socios",
      "Balances contables certificados (para aumentos o reducciones de capital)",
      "Declaraciones juradas de Beneficiario Final y Personas Expuestas Políticamente (PEP)"
    ],
    steps: [
      "Revisión y confección de actas societarias y dictamen de precalificación profesional",
      "Generación y pago de tasas retributivas de servicios",
      "Presentación digital de expediente ante mesa de entradas IGJ",
      "Respuesta a posibles vistas y retiro del testimonio final inscripto"
    ],
    deliverables: [
      "Dictamen de precalificación profesional firmado por abogado matriculado",
      "Testimonio con la toma de razón e inscripción definitiva de IGJ"
    ]
  },
  {
    id: "concursos",
    title: "Concursos y Reestructuraciones",
    tagline: "Soluciones jurídicas estratégicas para crisis financieras y protección patrimonial",
    badge: "Solvencia y rescate",
    iconName: "Scale",
    timeframe: "Atención inmediata prioritaria",
    category: "reestructuracion",
    description: "Asesoramiento en situaciones de crisis empresarial: acuerdos preventivos extrajudiciales (APE), concursos preventivos de acreedores, negociación de pasivos bancarios/comerciales y planes de reestructuración.",
    bullets: [
      "Acuerdos Preventivos Extrajudiciales (APE) con homologación judicial",
      "Apertura y conducción integral de Concursos Preventivos (Ley 24.522)",
      "Negociación directa de pasivos con entidades financieras y proveedores clave",
      "Protección patrimonial de directores y planes de continuidad operativa"
    ],
    fullDetail: "Una crisis financiera abordada a tiempo permite preservar la unidad productiva, frenar ejecuciones y embargos, y acordar quitas o esperas viables para la recuperación sustentable de la empresa.",
    requirements: [
      "Detalle de estado de cesación de pagos o dificultades económico-financieras",
      "Listado analítico de acreedores comerciales, bancarios y fiscales",
      "Últimos balances contables e inventario actualizado de activos y pasivos"
    ],
    steps: [
      "Diagnóstico urgente de solvencia y mapa de riesgo de ejecuciones",
      "Diseño de la estrategia de reestructuración (extrajudicial o concurso judicial)",
      "Mesa de negociación con acreedores estratégicos",
      "Presentación judicial y homologación del acuerdo"
    ],
    deliverables: [
      "Plan de reestructuración integral y cronograma de pagos",
      "Contratos de refinanciación y/o presentación formal de concurso preventivo",
      "Defensa judicial contra medidas cautelares y pedidos de quiebra"
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    category: "Constitución y Sociedades",
    question: "¿Cuánto demora constituir una sociedad comercial (SRL o SA) en IGJ?",
    answer: "A través del trámite con nuestro estudio, una SRL o SA suele tardar entre 7 y 15 días hábiles desde la firma del contrato constitutivo, dependiendo del tipo de trámite seleccionado (urgente o común). Nos encargamos de todo el proceso: reserva de nombre, redacción, dictamen de precalificación profesional, inscripción en IGJ y obtención del CUIT."
  },
  {
    category: "Registro de Marcas",
    question: "¿Por qué es fundamental registrar mi marca ante el INPI?",
    answer: "Tener un dominio web o una sociedad registrada no te otorga derechos sobre la marca comercial. El registro ante el Instituto Nacional de la Propiedad Industrial (INPI) es lo único que te confiere la propiedad exclusiva de tu nombre y logo durante 10 años renovables en toda la República Argentina, protegiéndote frente a copias y usos indebidos de competidores."
  },
  {
    category: "Contratos Comerciales",
    question: "¿Cómo se trabaja la redacción de contratos de distribución o franquicias?",
    answer: "Iniciamos con una reunión de diagnóstico para relevar las particularidades comerciales del negocio. Luego elaboramos un borrador que contempla todas las cláusulas clave: exclusividad territorial, metas mínimas de venta, confidencialidad, propiedad de clientes y mecanismos de rescisión sin indemnizaciones abusivas. Entregamos el contrato final en un plazo de 48 a 72 horas hábiles."
  },
  {
    category: "Trámites IGJ",
    question: "¿Qué es el trámite de inscripción de autoridades del Art. 60 de la Ley General de Sociedades?",
    answer: "Cada vez que una sociedad renueva o modifica su directorio o gerencia, la ley exige inscribir la designación ante la Inspección General de Justicia. No hacerlo genera trabas operativas inmediatas en bancos, AFIP y registros, e impide acreditar la representación legal frente a terceros."
  },
  {
    category: "Honorarios y Consultas",
    question: "¿Cómo se coordinan las consultas y los honorarios profesionales?",
    answer: "Ofrecemos consultas iniciales tanto de manera presencial en nuestro estudio de Av. Corrientes 1234 (CABA) como virtuales por Google Meet o Zoom. Los presupuestos se emiten por escrito con alcance delimitado, conforme a las pautas y aranceles del Colegio Público de Abogados de la Capital Federal."
  }
];
