export interface MembershipPlan {
  name: string;
  price: string;
  details: string;
}

export interface HomeCopy {
  pageTitle: string;
  navigation: {
    box: string;
    activities: string;
    pricing: string;
    timetable: string;
    members: string;
    language: string;
  };
  hero: {
    location: string;
    headline: string;
    description: string;
    trialCta: string;
    pricingCta: string;
    scrollCue: string;
  };
  box: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  coach: {
    eyebrow: string;
    title: string;
    specialties: string;
    description: string;
    imageAlt: string;
  };
  activities: {
    eyebrow: string;
    title: string;
    quote: string;
    items: string[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    quote: string;
    period: string;
    plans: MembershipPlan[];
    trialNote: string;
  };
  timetable: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
  community: {
    eyebrow: string;
    title: string;
    description: string;
    embedTitle: string;
    profileCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    phoneLabel: string;
    addressLabel: string;
    address: string[];
    trialCta: string;
    instagramCta: string;
    legal: string;
    privacy: string;
    cookies: string;
  };
  footer: string;
}

const spanishPlans: MembershipPlan[] = [
  {
    name: "2 Clases",
    price: "60,00 €",
    details:
      "Open Box, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ: ilimitado. WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, PUMP & CARDIO: 2/semana.",
  },
  {
    name: "3 Clases",
    price: "80,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: ilimitado.",
  },
  {
    name: "Ilimitado",
    price: "100,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: ilimitado.",
  },
  {
    name: "4 días",
    price: "90,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: ilimitado.",
  },
  {
    name: "One",
    price: "40,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: 1/semana.",
  },
  {
    name: "Kids 3",
    price: "40,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: 3/semana.",
  },
  {
    name: "Open Box",
    price: "85,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Halterofilia, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gimnasia y Básicos (butterfly pull-up), Estiramientos, COMP & BBQ, PUMP & CARDIO: ilimitado.",
  },
];

const englishPlans: MembershipPlan[] = [
  {
    name: "2 classes",
    price: "60,00 €",
    details:
      "Open Box, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ: unlimited. WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, PUMP & CARDIO: 2/week.",
  },
  {
    name: "3 classes",
    price: "80,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: unlimited.",
  },
  {
    name: "Unlimited",
    price: "100,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: unlimited.",
  },
  {
    name: "4 days",
    price: "90,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: unlimited.",
  },
  {
    name: "One",
    price: "40,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: 1/week.",
  },
  {
    name: "Kids 3",
    price: "40,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: 3/week.",
  },
  {
    name: "Open Box",
    price: "85,00 €",
    details:
      "Open Box, WOD, HYROX - HYBRID - RACING, Weightlifting, 12 DAYS, Yoga, OPEN 26.3, BBQ, Gymnastics & Basics (butterfly pull-up), Stretching, COMP & BBQ, PUMP & CARDIO: unlimited.",
  },
];

export const homeCopy: Record<"es" | "en", HomeCopy> = {
  es: {
    pageTitle: "SB Hybrid Performance Mallorca | BUILD DIFFERENT",
    navigation: {
      box: "El box",
      activities: "Actividades",
      pricing: "Tarifas",
      timetable: "Horario",
      members: "Zona socios",
      language: "English",
    },
    hero: {
      location: "Gimnasio CrossFit y HYROX · Palma de Mallorca",
      headline: "Ven a entrenar con nosotros.",
      description:
        "CrossFit, HYROX, halterofilia y más. Clases adaptadas a tu nivel, con un coach pendiente de ti.",
      trialCta: "Prueba una clase gratis",
      pricingCta: "Ver tarifas",
      scrollCue: "Conoce el box",
    },
    box: {
      eyebrow: "EL BOX",
      title: "Ven a conocernos. Empieza tu desafío.",
      paragraphs: [
        "El box es el lugar donde entrenamos. También es un sitio para divertirse, compartir el esfuerzo y conocer gente que comparte tu pasión.",
        "Entrenamos juntos. Las clases se adaptan a tu nivel, con plazas limitadas y un coach pendiente de ti.",
      ],
    },
    coach: {
      eyebrow: "NUESTRO COACH",
      title: "Juanjo",
      specialties: "CROSSFIT LEVEL 2 · MOVIMIENTOS OLÍMPICOS · KETTLEBELL",
      description: "Un coach pendiente de ti en cada clase.",
      imageAlt: "Juanjo en el box con un perro.",
    },
    activities: {
      eyebrow: "MUÉVETE A TU MANERA",
      title: "Actividades",
      quote: "Lo único imposible es aquello que no intentas.",
      items: [
        "Open Box",
        "WOD",
        "HYROX · HYBRID · RACING",
        "Halterofilia",
        "Gimnasia y básicos",
        "Yoga",
        "Estiramientos",
        "PUMP & CARDIO",
        "OPEN 26.3",
        "12 DAYS",
      ],
    },
    pricing: {
      eyebrow: "TARIFAS",
      title: "Encuentra tu ritmo.",
      quote:
        "No es lo que tienes, sino cómo usas lo que tienes lo que marca la diferencia.",
      period: "/ mes",
      plans: spanishPlans,
      trialNote: "Prueba gratis una clase",
    },
    timetable: {
      eyebrow: "PLANIFICA TU PRÓXIMO WOD",
      title: "Horario",
      description: "Consulta las clases y reserva tu plaza.",
      cta: "Ver horario",
    },
    community: {
      eyebrow: "DENTRO Y FUERA DEL BOX",
      title: "Entrena en comunidad.",
      description:
        "Conoce a la gente, el esfuerzo compartido y los momentos que hacen Strongbox.",
      embedTitle: "Publicaciones y vídeos de Strongbox en Instagram",
      profileCta: "Ver Strongbox en Instagram",
    },
    contact: {
      eyebrow: "PRIMERA CLASE GRATIS",
      title: "Ven a conocernos.",
      description:
        "Pide tu clase de prueba gratuita o pregúntanos cualquier duda.",
      phoneLabel: "Teléfono",
      addressLabel: "Dónde estamos",
      address: [
        "Calle Gran Vía Asima 18, Nave 3",
        "07009 Palma de Mallorca, Islas Baleares, España",
      ],
      trialCta: "Apúntate ahora",
      instagramCta: "Instagram",
      legal: "Aviso legal",
      privacy: "Política de privacidad",
      cookies: "Política de cookies",
    },
    footer: "SB HYBRID PERFORMANCE · MALLORCA",
  },
  en: {
    pageTitle: "SB Hybrid Performance Mallorca | BUILD DIFFERENT",
    navigation: {
      box: "The box",
      activities: "Activities",
      pricing: "Memberships",
      timetable: "Timetable",
      members: "Member area",
      language: "Español",
    },
    hero: {
      location: "CrossFit & HYROX gym · Palma de Mallorca",
      headline: "Come train with us.",
      description:
        "CrossFit, HYROX, Olympic lifting and more. Classes adapt to your level, with a coach there for you.",
      trialCta: "Try a free class",
      pricingCta: "View memberships",
      scrollCue: "Explore the gym",
    },
    box: {
      eyebrow: "THE BOX",
      title: "Come and meet us. Start your challenge.",
      paragraphs: [
        "The box is where we train. It is also a place to have fun, share effort and meet people who share your passion.",
        "We train together. Classes adapt to your level, with limited spaces and a coach keeping an eye on you.",
      ],
    },
    coach: {
      eyebrow: "MEET YOUR COACH",
      title: "Juanjo",
      specialties: "CROSSFIT LEVEL 2 · OLYMPIC LIFTING · KETTLEBELL",
      description: "A coach keeping an eye on you in every class.",
      imageAlt: "Juanjo at the gym with a dog.",
    },
    activities: {
      eyebrow: "MOVE YOUR WAY",
      title: "Activities",
      quote: "The only impossible thing is what you never try.",
      items: [
        "Open Box",
        "WOD",
        "HYROX · HYBRID · RACING",
        "Weightlifting",
        "Gymnastics & basics",
        "Yoga",
        "Stretching",
        "PUMP & CARDIO",
        "OPEN 26.3",
        "12 DAYS",
      ],
    },
    pricing: {
      eyebrow: "MEMBERSHIPS",
      title: "Find your pace.",
      quote:
        "It is not what you have, but how you use what you have, that makes the difference.",
      period: "/ month",
      plans: englishPlans,
      trialNote: "Try a class for free",
    },
    timetable: {
      eyebrow: "PLAN YOUR NEXT WOD",
      title: "Timetable",
      description: "See the classes and reserve your place.",
      cta: "View timetable",
    },
    community: {
      eyebrow: "IN AND OUT OF THE BOX",
      title: "Train together.",
      description:
        "Meet the people, shared effort and moments that make Strongbox.",
      embedTitle: "Strongbox posts and videos on Instagram",
      profileCta: "See Strongbox on Instagram",
    },
    contact: {
      eyebrow: "YOUR FIRST CLASS IS FREE",
      title: "Come and meet us.",
      description: "Book a free trial class or ask us a question.",
      phoneLabel: "Phone",
      addressLabel: "Find us",
      address: [
        "Calle Gran Vía Asima 18, Nave 3",
        "07009 Palma de Mallorca, Balearic Islands, Spain",
      ],
      trialCta: "Book a free class",
      instagramCta: "Instagram",
      legal: "Legal notice",
      privacy: "Privacy policy",
      cookies: "Cookie policy",
    },
    footer: "SB HYBRID PERFORMANCE · MALLORCA",
  },
};
