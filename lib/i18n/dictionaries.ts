import type { Locale } from "./config";

/**
 * Brazilian Portuguese is the source of truth. `Dictionary` is derived from it,
 * so the English and Spanish objects are type-checked to have the exact shape.
 */
const pt = {
  nav: {
    home: "Home",
    about: "Quem Somos",
    visas: "Vistos",
    expert: "Especialista",
    contact: "Contato",
    cta: "Descubra Seu Visto",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  languageSwitcher: {
    aria: "Selecionar idioma",
    label: "Idioma",
  },
  stats: {
    profiles: "Perfis analisados",
    approvalShort: "Aprovação inicial",
    approvalLong: "Aprovação em elegibilidade inicial",
    countries: "Países atendidos",
  },
  hero: {
    badge: "Leva menos de 2 minutos",
    titleLead: "Realize seu sonho americano com a",
    brand: "Summit Visa",
    subtitle: "Sua porta de entrada para os EUA começa aqui",
    qualifyLead: "Descubra se você se qualifica para os vistos ",
    qualifyOr: " ou ",
    qualifyTrail: "",
    cta: "Ver se meu perfil se qualifica",
    fineprint:
      "Esta avaliação não é indicada para vistos de turismo, estudo ou trabalho temporário.",
  },
  audience: {
    title: "Para quem é esta avaliação?",
    subtitle:
      "Esta avaliação é exclusiva para profissionais que atendem aos critérios mínimos exigidos pelos vistos EB-1 e EB-2 NIW.",
    cards: [
      {
        title: "Mínimo 5 anos de experiência",
        description: "Trajetória profissional consolidada em sua área de atuação.",
      },
      {
        title: "Graduação ou pós-graduação",
        description: "Formação acadêmica em nível superior ou especialização.",
      },
      {
        title: "Impacto comprovado",
        description:
          "Carreira com liderança, especialização ou contribuições relevantes.",
      },
    ],
    banner:
      "Se você não atende a esses critérios, esta avaliação não é indicada para você.",
  },
  visas: {
    title: "Entenda os vistos EB-1 e EB-2 NIW",
    subtitle:
      "Duas das categorias mais valorizadas para imigração permanente aos Estados Unidos, destinadas a profissionais altamente qualificados.",
    eb1: {
      code: "EB-1",
      name: "Habilidade Extraordinária",
      description:
        "Para profissionais com destaque elevado em sua área, como pesquisadores, executivos, cientistas ou especialistas com evidências de liderança, reconhecimento internacional ou impacto relevante.",
      bullets: [
        "Reconhecimento internacional",
        "Prêmios e publicações",
        "Liderança comprovada",
      ],
    },
    eb2: {
      code: "EB-2 NIW",
      name: "National Interest Waiver",
      description:
        "Para profissionais com graduação ou pós-graduação e experiência sólida, cujo trabalho possa trazer benefício substancial aos Estados Unidos, dispensando a necessidade de oferta de emprego.",
      bullets: [
        "Dispensa de oferta de emprego",
        "Benefício nacional comprovado",
        "Autopatrocínio permitido",
      ],
    },
  },
  about: {
    title: "Sobre a Summit Visa",
    subtitle:
      "Consultoria premium em imigração americana com foco em processos EB-1 e EB-2 NIW. Oferecemos suporte administrativo completo para profissionais qualificados que desejam construir seu futuro nos Estados Unidos.",
    values: [
      {
        title: "Foco em Resultados",
        description:
          "Trabalhamos com critérios reais de elegibilidade, sem falsas promessas.",
      },
      {
        title: "Ética e Transparência",
        description:
          "Posicionamento sério e responsável em cada etapa do processo.",
      },
      {
        title: "Atendimento Personalizado",
        description: "Cada caso é único e merece atenção individualizada.",
      },
    ],
  },
  expert: {
    quote:
      "Minha missão é ajudar profissionais qualificados a conquistarem seu espaço nos Estados Unidos através de um processo transparente, ético e fundamentado em critérios reais de elegibilidade.",
    name: "Flávio Braga",
    role: "CEO e Fundador",
    location: "Summit Visa · Orlando, FL",
    readMore: "Ver mais sobre Flávio",
    readLess: "Ver menos",
    bio: "Com mais de uma década de experiência em processos de imigração americana, Flávio fundou a Summit Visa para oferecer um serviço de consultoria administrativa pautado pela transparência e por critérios reais de elegibilidade — sempre em nome do próprio cliente (self-petitioner).",
  },
  transparency: {
    title: "Transparência e Conformidade",
    point1: {
      prefix: "A Summit Visa é uma consultoria administrativa e ",
      strong: "não é um escritório de advocacia",
      suffix: ". Não prestamos aconselhamento jurídico.",
    },
    point2:
      "Nosso papel é oferecer suporte administrativo e informativo para processos de imigração, sempre em nome do próprio cliente (self-petitioner).",
    note: "Para orientação legal específica, recomendamos a consulta com um advogado de imigração licenciado.",
  },
  finalCta: {
    title: "Pronto para descobrir sua elegibilidade?",
    subtitle:
      "Faça nossa avaliação gratuita e descubra se o seu perfil se qualifica para os vistos EB-1 ou EB-2 NIW.",
    button: "Iniciar avaliação gratuita",
  },
  disclaimer: {
    title: "Aviso de Responsabilidade",
    body: "Atuamos como consultoria administrativa perante o USCIS, sempre em nome do próprio cliente (self-petitioner). O conteúdo apresentado é estritamente informativo e não substitui aconselhamento jurídico. Para orientação legal específica, recomendamos a consulta com um advogado de imigração licenciado.",
  },
  footer: {
    tagline:
      "Sua porta de entrada para os EUA. Consultoria premium em imigração americana com foco em resultados comprovados e critérios reais de elegibilidade.",
    contactTitle: "Contato",
    location: "Orlando — FL",
    legalTitle: "Declaração Legal",
    legalBody:
      "A Summit Visa é uma consultoria privada de imigração e não é afiliada a qualquer órgão do governo dos Estados Unidos. Nossos serviços incluem assessoria administrativa e preparação para processos de imigração, mediante o pagamento de taxas de serviço.",
    copyright: "© 2025 Summit Visa",
    privacy: "Política de Privacidade",
    legalLink: "Aviso Legal",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About Us",
    visas: "Visas",
    expert: "Specialist",
    contact: "Contact",
    cta: "Discover Your Visa",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  languageSwitcher: {
    aria: "Select language",
    label: "Language",
  },
  stats: {
    profiles: "Profiles analyzed",
    approvalShort: "Initial approval",
    approvalLong: "Initial eligibility approval",
    countries: "Countries served",
  },
  hero: {
    badge: "Takes less than 2 minutes",
    titleLead: "Make your American dream real with",
    brand: "Summit Visa",
    subtitle: "Your gateway to the U.S. starts here",
    qualifyLead: "Find out if you qualify for the ",
    qualifyOr: " or ",
    qualifyTrail: " visa",
    cta: "See if my profile qualifies",
    fineprint:
      "This assessment is not intended for tourism, study, or temporary work visas.",
  },
  audience: {
    title: "Who is this assessment for?",
    subtitle:
      "This assessment is exclusively for professionals who meet the minimum criteria required by the EB-1 and EB-2 NIW visas.",
    cards: [
      {
        title: "At least 5 years of experience",
        description: "An established professional track record in your field.",
      },
      {
        title: "Bachelor's or graduate degree",
        description: "Higher education or a specialized qualification.",
      },
      {
        title: "Proven impact",
        description:
          "A career marked by leadership, expertise, or relevant contributions.",
      },
    ],
    banner:
      "If you don't meet these criteria, this assessment isn't right for you.",
  },
  visas: {
    title: "Understanding the EB-1 and EB-2 NIW visas",
    subtitle:
      "Two of the most sought-after categories for permanent immigration to the United States, designed for highly qualified professionals.",
    eb1: {
      code: "EB-1",
      name: "Extraordinary Ability",
      description:
        "For professionals who stand out in their field — researchers, executives, scientists, or specialists with evidence of leadership, international recognition, or significant impact.",
      bullets: [
        "International recognition",
        "Awards and publications",
        "Proven leadership",
      ],
    },
    eb2: {
      code: "EB-2 NIW",
      name: "National Interest Waiver",
      description:
        "For professionals with a bachelor's or graduate degree and solid experience whose work can bring substantial benefit to the United States, waiving the need for a job offer.",
      bullets: [
        "No job offer required",
        "Proven national benefit",
        "Self-petition allowed",
      ],
    },
  },
  about: {
    title: "About Summit Visa",
    subtitle:
      "Premium U.S. immigration consulting focused on EB-1 and EB-2 NIW cases. We provide full administrative support for qualified professionals who want to build their future in the United States.",
    values: [
      {
        title: "Results-Focused",
        description: "We work with real eligibility criteria — no false promises.",
      },
      {
        title: "Ethics and Transparency",
        description:
          "A serious, responsible approach at every stage of the process.",
      },
      {
        title: "Personalized Service",
        description: "Every case is unique and deserves individual attention.",
      },
    ],
  },
  expert: {
    quote:
      "My mission is to help qualified professionals earn their place in the United States through a transparent, ethical process grounded in real eligibility criteria.",
    name: "Flávio Braga",
    role: "CEO and Founder",
    location: "Summit Visa · Orlando, FL",
    readMore: "Read more about Flávio",
    readLess: "Show less",
    bio: "With more than a decade of experience in U.S. immigration cases, Flávio founded Summit Visa to offer administrative consulting built on transparency and real eligibility criteria — always on the client's own behalf (self-petitioner).",
  },
  transparency: {
    title: "Transparency and Compliance",
    point1: {
      prefix: "Summit Visa is an administrative consultancy and is ",
      strong: "not a law firm",
      suffix: ". We do not provide legal advice.",
    },
    point2:
      "Our role is to provide administrative and informational support for immigration cases, always on the client's own behalf (self-petitioner).",
    note: "For specific legal guidance, we recommend consulting a licensed immigration attorney.",
  },
  finalCta: {
    title: "Ready to discover your eligibility?",
    subtitle:
      "Take our free assessment and find out whether your profile qualifies for the EB-1 or EB-2 NIW visas.",
    button: "Start free assessment",
  },
  disclaimer: {
    title: "Disclaimer",
    body: "We act as an administrative consultancy before USCIS, always on the client's own behalf (self-petitioner). The content presented is strictly informational and does not replace legal advice. For specific legal guidance, we recommend consulting a licensed immigration attorney.",
  },
  footer: {
    tagline:
      "Your gateway to the U.S. Premium U.S. immigration consulting focused on proven results and real eligibility criteria.",
    contactTitle: "Contact",
    location: "Orlando — FL",
    legalTitle: "Legal Statement",
    legalBody:
      "Summit Visa is a private immigration consultancy and is not affiliated with any U.S. government agency. Our services include administrative assistance and preparation for immigration cases, for a service fee.",
    copyright: "© 2025 Summit Visa",
    privacy: "Privacy Policy",
    legalLink: "Legal Disclaimer",
  },
};

const es: Dictionary = {
  nav: {
    home: "Inicio",
    about: "Quiénes Somos",
    visas: "Visas",
    expert: "Especialista",
    contact: "Contacto",
    cta: "Descubra Su Visa",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  languageSwitcher: {
    aria: "Seleccionar idioma",
    label: "Idioma",
  },
  stats: {
    profiles: "Perfiles analizados",
    approvalShort: "Aprobación inicial",
    approvalLong: "Aprobación en elegibilidad inicial",
    countries: "Países atendidos",
  },
  hero: {
    badge: "Toma menos de 2 minutos",
    titleLead: "Haga realidad su sueño americano con",
    brand: "Summit Visa",
    subtitle: "Su puerta de entrada a EE. UU. comienza aquí",
    qualifyLead: "Descubra si califica para las visas ",
    qualifyOr: " o ",
    qualifyTrail: "",
    cta: "Ver si mi perfil califica",
    fineprint:
      "Esta evaluación no está indicada para visas de turismo, estudio o trabajo temporal.",
  },
  audience: {
    title: "¿Para quién es esta evaluación?",
    subtitle:
      "Esta evaluación es exclusiva para profesionales que cumplen los criterios mínimos exigidos por las visas EB-1 y EB-2 NIW.",
    cards: [
      {
        title: "Mínimo 5 años de experiencia",
        description: "Una trayectoria profesional consolidada en su área.",
      },
      {
        title: "Grado o posgrado",
        description: "Formación académica de nivel superior o especialización.",
      },
      {
        title: "Impacto comprobado",
        description:
          "Una carrera con liderazgo, especialización o contribuciones relevantes.",
      },
    ],
    banner:
      "Si no cumple estos criterios, esta evaluación no es para usted.",
  },
  visas: {
    title: "Entienda las visas EB-1 y EB-2 NIW",
    subtitle:
      "Dos de las categorías más valoradas para la inmigración permanente a los Estados Unidos, destinadas a profesionales altamente cualificados.",
    eb1: {
      code: "EB-1",
      name: "Habilidad Extraordinaria",
      description:
        "Para profesionales con gran destaque en su área, como investigadores, ejecutivos, científicos o especialistas con evidencia de liderazgo, reconocimiento internacional o impacto relevante.",
      bullets: [
        "Reconocimiento internacional",
        "Premios y publicaciones",
        "Liderazgo comprobado",
      ],
    },
    eb2: {
      code: "EB-2 NIW",
      name: "National Interest Waiver",
      description:
        "Para profesionales con grado o posgrado y experiencia sólida, cuyo trabajo pueda aportar un beneficio sustancial a los Estados Unidos, eximiendo la necesidad de una oferta de empleo.",
      bullets: [
        "Sin oferta de empleo requerida",
        "Beneficio nacional comprobado",
        "Autopatrocinio permitido",
      ],
    },
  },
  about: {
    title: "Sobre Summit Visa",
    subtitle:
      "Consultoría premium en inmigración estadounidense enfocada en procesos EB-1 y EB-2 NIW. Ofrecemos soporte administrativo completo para profesionales cualificados que desean construir su futuro en los Estados Unidos.",
    values: [
      {
        title: "Enfoque en Resultados",
        description:
          "Trabajamos con criterios reales de elegibilidad, sin falsas promesas.",
      },
      {
        title: "Ética y Transparencia",
        description:
          "Una postura seria y responsable en cada etapa del proceso.",
      },
      {
        title: "Atención Personalizada",
        description: "Cada caso es único y merece atención individualizada.",
      },
    ],
  },
  expert: {
    quote:
      "Mi misión es ayudar a profesionales cualificados a ganar su lugar en los Estados Unidos mediante un proceso transparente, ético y fundamentado en criterios reales de elegibilidad.",
    name: "Flávio Braga",
    role: "CEO y Fundador",
    location: "Summit Visa · Orlando, FL",
    readMore: "Ver más sobre Flávio",
    readLess: "Ver menos",
    bio: "Con más de una década de experiencia en procesos de inmigración estadounidense, Flávio fundó Summit Visa para ofrecer un servicio de consultoría administrativa basado en la transparencia y en criterios reales de elegibilidad — siempre en nombre del propio cliente (self-petitioner).",
  },
  transparency: {
    title: "Transparencia y Cumplimiento",
    point1: {
      prefix: "Summit Visa es una consultoría administrativa y ",
      strong: "no es un bufete de abogados",
      suffix: ". No brindamos asesoramiento jurídico.",
    },
    point2:
      "Nuestro papel es ofrecer soporte administrativo e informativo para procesos de inmigración, siempre en nombre del propio cliente (self-petitioner).",
    note: "Para orientación legal específica, recomendamos consultar a un abogado de inmigración licenciado.",
  },
  finalCta: {
    title: "¿Listo para descubrir su elegibilidad?",
    subtitle:
      "Realice nuestra evaluación gratuita y descubra si su perfil califica para las visas EB-1 o EB-2 NIW.",
    button: "Iniciar evaluación gratuita",
  },
  disclaimer: {
    title: "Aviso de Responsabilidad",
    body: "Actuamos como consultoría administrativa ante USCIS, siempre en nombre del propio cliente (self-petitioner). El contenido presentado es estrictamente informativo y no sustituye el asesoramiento jurídico. Para orientación legal específica, recomendamos consultar a un abogado de inmigración licenciado.",
  },
  footer: {
    tagline:
      "Su puerta de entrada a EE. UU. Consultoría premium en inmigración estadounidense enfocada en resultados comprobados y criterios reales de elegibilidad.",
    contactTitle: "Contacto",
    location: "Orlando — FL",
    legalTitle: "Declaración Legal",
    legalBody:
      "Summit Visa es una consultoría privada de inmigración y no está afiliada a ningún organismo del gobierno de los Estados Unidos. Nuestros servicios incluyen asesoría administrativa y preparación para procesos de inmigración, mediante el pago de tarifas de servicio.",
    copyright: "© 2025 Summit Visa",
    privacy: "Política de Privacidad",
    legalLink: "Aviso Legal",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { pt, en, es };
