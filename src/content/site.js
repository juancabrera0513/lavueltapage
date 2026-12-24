// Site-wide copy: navigation, footer, home, contact, 404.

export const site = {
  es: {
    meta: {
      homeTitle: "La Vuelta Labs · Estudio independiente de videojuegos",
      homeDescription:
        "Estudio independiente de videojuegos fundado por un desarrollador dominicano. Creadores de DiskoVolt, STOP y ¿Quién Soy? Biblia. De dónde vienes no define hasta dónde puedes llegar."
    },
    nav: {
      games: "Juegos",
      diskovolt: "DiskoVolt",
      stop: "STOP",
      bible: "¿Quién Soy? Biblia",
      studio: "Estudio",
      about: "Nosotros",
      contact: "Contacto",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      language: "Idioma",
      skip: "Saltar al contenido",
      home: "Inicio de La Vuelta Labs"
    },
    status: {
      live: "Disponible en Google Play",
      dev: "En desarrollo",
      android: "Android",
      pc: "PC"
    },
    home: {
      heroBadge: "Nuevo juego · En desarrollo",
      heroLead: "¿Te acuerdas de los tazos?",
      heroText:
        "Volvieron. DiskoVolt es nuestro juego de duelos de tazos con física real: apunta, lanza el slammer y quédate con todo lo que voltees. 165 tazos para coleccionar y un Mundial por ganar.",
      heroPrimary: "Conoce DiskoVolt",
      heroSecondary: "Ver el teaser",
      heroStats: [
        { value: "165", label: "tazos" },
        { value: "20", label: "slammers" },
        { value: "4", label: "sedes" }
      ],
      studioEyebrow: "La Vuelta Labs",
      studioTitle: "De dónde vienes no define hasta dónde puedes llegar.",
      studioText:
        "Somos un estudio independiente de videojuegos, fundado por un desarrollador dominicano y construido sobre una convicción: los sueños se pueden alcanzar, sin importar de dónde vengas. Orgullosos de nuestras raíces, sin límites en lo que aspiramos a crear.",
      studioCta: "Conoce el estudio",
      gamesEyebrow: "Nuestros juegos",
      gamesTitle: "Inspirados en lo que vivimos. Creados para lo que viene.",
      gamesText:
        "Algunos de nuestros juegos nacen de recuerdos de la infancia; otros son mundos completamente nuevos. La nostalgia es parte de nuestra inspiración, no el límite de nuestra imaginación.",
      games: {
        diskovolt: {
          tag: "Duelos de tazos",
          text: "Lanza el slammer, voltea la pila y colecciona. Del barrio al Mundial, con física real en cada tiro.",
          cta: "Conoce DiskoVolt"
        },
        stop: {
          tag: "Juego de palabras",
          text: "Una letra, varias categorías y un reloj en contra. El clásico juego de palabras, contra rivales de IA.",
          cta: "Ver STOP"
        },
        bible: {
          tag: "Trivia bíblica",
          text: "Lee las pistas y adivina el personaje de la Biblia. Solo o pasando el teléfono.",
          cta: "Ver ¿Quién Soy?"
        }
      },
      dvEyebrow: "DiskoVolt",
      dvTitle: "Del barrio al Mundial.",
      dvText:
        "Doce rivales y cuatro sedes. Empiezas en la cancha del barrio y terminas en un estadio de noche con todo en juego.",
      dvCta: "Ver la historia",
      principlesEyebrow: "Nuestros valores",
      principlesTitle: "Lo que nos mueve.",
      principlesCta: "Misión, visión y propósito",
      contactTitle: "¿Hablamos?",
      contactText:
        "Prensa, colaboraciones, soporte o simplemente ganas de contarnos tu mejor tiro. Escríbenos.",
      contactCta: "Escríbenos"
    },
    values: [
      { title: "Creatividad", text: "Imaginar sin límites." },
      { title: "Perseverancia", text: "Seguir construyendo, incluso cuando el camino se pone difícil." },
      { title: "Autenticidad", text: "Ser fieles a quienes somos y a de dónde venimos." },
      { title: "Innovación", text: "Explorar nuevas ideas y desafiar lo establecido." },
      { title: "Inspiración", text: "Animar a otros a creer en lo que pueden llegar a ser." },
      { title: "Comunidad", text: "Unir a las personas a través de experiencias de juego que signifiquen algo." }
    ],
    about: {
      metaTitle: "Nosotros · La Vuelta Labs",
      metaDescription:
        "La Vuelta Labs es un estudio independiente de videojuegos fundado por un desarrollador dominicano. Nuestra misión, visión, propósito y valores.",
      eyebrow: "Sobre nosotros",
      title: "De dónde vienes no define hasta dónde puedes llegar.",
      intro:
        "La Vuelta Labs es un estudio independiente de videojuegos con ambiciones globales: orgulloso de sus raíces y sin límites en sus aspiraciones.",
      whoEyebrow: "Quiénes somos",
      whoTitle: "Un estudio construido desde cero.",
      who: [
        "La Vuelta Labs es un estudio independiente de desarrollo de videojuegos construido sobre una convicción: los sueños se pueden alcanzar, sin importar de dónde vengas.",
        "Fundado por un desarrollador dominicano apasionado por la tecnología, la creatividad y los videojuegos, nuestro estudio representa ambición, perseverancia y el valor de construir algo significativo desde cero.",
        "Creemos que tu origen, tus circunstancias y tus recursos nunca deberían definir los límites de tu potencial."
      ],
      inspirationTitle: "Raíces que inspiran, no que limitan.",
      inspirationText:
        "Algunos de nuestros proyectos nacen de recuerdos de la infancia, como los tazos que hoy viven en DiskoVolt. Pero también creamos juegos, mundos y experiencias completamente originales. La nostalgia es parte de nuestra inspiración, no el límite de nuestra imaginación.",
      missionLabel: "Misión",
      mission:
        "Crear experiencias de juego originales, innovadoras y memorables que entretengan, conecten e inspiren a personas de todo el mundo a creer en su propio potencial y perseguir sus sueños.",
      visionLabel: "Visión",
      vision:
        "Convertirnos en un estudio independiente reconocido a nivel mundial que inspire a las próximas generaciones de creadores, demostrando que lo extraordinario puede venir de cualquier lugar.",
      purposeEyebrow: "Nuestro propósito",
      purposeTitle: "Más que videojuegos.",
      purpose: [
        "Queremos construir algo que le recuerde a la gente que vale la pena perseguir sus sueños, sin importar dónde empiece su camino.",
        "El éxito no está reservado para quienes empiezan con ventajas. Las grandes ideas, la creatividad y la determinación pueden venir de cualquier rincón del mundo."
      ],
      valuesEyebrow: "Nuestros valores",
      valuesTitle: "Lo que nos mueve.",
      closing:
        "No solo queremos que la gente juegue nuestros juegos. Queremos que miren lo que hemos construido y se den cuenta de que sus propios sueños también son posibles.",
      closingPrimary: "Ver nuestros juegos",
      closingSecondary: "Escríbenos"
    },
    contact: {
      metaTitle: "Contacto · La Vuelta Labs",
      eyebrow: "Contacto",
      title: "Escríbenos",
      intro:
        "Para soporte, prensa, colaboraciones o preguntas sobre nuestros juegos, escríbenos por correo. Respondemos lo antes posible.",
      emailLabel: "Correo",
      cta: "Enviar correo",
      topicsTitle: "¿Sobre qué nos escribes?",
      topics: [
        { label: "Soporte de STOP", subject: "Soporte · STOP" },
        { label: "Soporte de ¿Quién Soy? Biblia", subject: "Soporte · ¿Quién Soy? Biblia" },
        { label: "DiskoVolt", subject: "DiskoVolt" },
        { label: "Prensa y colaboraciones", subject: "Prensa / colaboración" }
      ]
    },
    support: {
      metaTitle: "Soporte de STOP · La Vuelta Labs",
      eyebrow: "Soporte",
      title: "Soporte de STOP",
      intro:
        "¿Necesitas ayuda con STOP, tienes una pregunta o quieres reportar un error? Escríbenos y revisaremos tu mensaje.",
      tipsTitle: "Para ayudarte más rápido, incluye:",
      tips: [
        "El modelo de tu teléfono y la versión de Android.",
        "Qué estabas haciendo cuando ocurrió el problema.",
        "Una captura de pantalla, si puedes."
      ],
      emailLabel: "Correo de soporte",
      appName: "App",
      developer: "Desarrollador",
      cta: "Escribir a soporte",
      subject: "Soporte · STOP"
    },
    footer: {
      tagline: "Estudio independiente de videojuegos. De dónde vienes no define hasta dónde puedes llegar.",
      about: "Nosotros",
      games: "Juegos",
      legal: "Legal",
      studio: "Estudio",
      stopPrivacy: "Privacidad de STOP",
      stopTerms: "Términos de STOP",
      biblePrivacy: "Privacidad de ¿Quién Soy? Biblia",
      support: "Soporte de STOP",
      contact: "Contacto",
      rights: "Todos los derechos reservados."
    },
    notFound: {
      metaTitle: "Página no encontrada · La Vuelta Labs",
      eyebrow: "Error 404",
      title: "Este tazo cayó boca abajo.",
      text: "La página que buscas no existe o cambió de lugar.",
      cta: "Volver al inicio"
    },
    common: {
      lastUpdated: "Última actualización",
      backHome: "Volver al inicio",
      newTab: "(se abre en una pestaña nueva)"
    }
  },

  en: {
    meta: {
      homeTitle: "La Vuelta Labs · Independent game studio",
      homeDescription:
        "An independent game studio founded by a Dominican developer. Makers of DiskoVolt, STOP and ¿Quién Soy? Biblia. Where you come from doesn't define how far you can go."
    },
    nav: {
      games: "Games",
      diskovolt: "DiskoVolt",
      stop: "STOP",
      bible: "¿Quién Soy? Biblia",
      studio: "Studio",
      about: "About us",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      language: "Language",
      skip: "Skip to content",
      home: "La Vuelta Labs home"
    },
    status: {
      live: "On Google Play",
      dev: "In development",
      android: "Android",
      pc: "PC"
    },
    home: {
      heroBadge: "New game · In development",
      heroLead: "Remember tazos?",
      heroText:
        "They're back. DiskoVolt is our tazo-dueling game with real physics: aim, throw the slammer and keep everything you flip. 165 tazos to collect and a World Championship to win.",
      heroPrimary: "Meet DiskoVolt",
      heroSecondary: "Watch the teaser",
      heroStats: [
        { value: "165", label: "tazos" },
        { value: "20", label: "slammers" },
        { value: "4", label: "venues" }
      ],
      studioEyebrow: "La Vuelta Labs",
      studioTitle: "Where you come from doesn't define how far you can go.",
      studioText:
        "We're an independent game studio, founded by a Dominican developer and built on the belief that dreams are achievable, regardless of where you come from. Proud of our roots, limitless in our aspirations.",
      studioCta: "Meet the studio",
      gamesEyebrow: "Our games",
      gamesTitle: "Inspired by where we've been. Built for where we're going.",
      gamesText:
        "Some of our games grow out of childhood memories; others are entirely new worlds. Nostalgia is part of our creative inspiration, not the boundary of our imagination.",
      games: {
        diskovolt: {
          tag: "Tazo duels",
          text: "Throw the slammer, flip the stack and collect. From the barrio to the Worlds, with real physics on every throw.",
          cta: "Meet DiskoVolt"
        },
        stop: {
          tag: "Word game",
          text: "One letter, a handful of categories and a ticking clock. The classic Spanish word game, against AI rivals.",
          cta: "See STOP"
        },
        bible: {
          tag: "Bible trivia",
          text: "Read the clues and guess the Bible character. Play solo or pass the phone around.",
          cta: "See ¿Quién Soy?"
        }
      },
      dvEyebrow: "DiskoVolt",
      dvTitle: "From the barrio to the Worlds.",
      dvText:
        "Twelve rivals, four venues. You start on the neighborhood court and finish in a stadium at night with everything on the line.",
      dvCta: "See the story",
      principlesEyebrow: "Our core values",
      principlesTitle: "What drives us.",
      principlesCta: "Mission, vision and purpose",
      contactTitle: "Let's talk",
      contactText:
        "Press, partnerships, support, or you just want to tell us about your best throw. Drop us a line.",
      contactCta: "Email us"
    },
    values: [
      { title: "Creativity", text: "Imagine without limits." },
      { title: "Perseverance", text: "Keep building, even when the journey is difficult." },
      { title: "Authenticity", text: "Stay true to who we are and where we come from." },
      { title: "Innovation", text: "Explore new ideas and challenge conventions." },
      { title: "Inspiration", text: "Encourage others to believe in what they can become." },
      { title: "Community", text: "Bring people together through meaningful gaming experiences." }
    ],
    about: {
      metaTitle: "About us · La Vuelta Labs",
      metaDescription:
        "La Vuelta Labs is an independent game studio founded by a Dominican developer. Our mission, vision, purpose and core values.",
      eyebrow: "About us",
      title: "Where you come from doesn't define how far you can go.",
      intro:
        "La Vuelta Labs is an independent game studio with global ambitions: proud of its roots and limitless in its aspirations.",
      whoEyebrow: "Who we are",
      whoTitle: "A studio built from the ground up.",
      who: [
        "La Vuelta Labs is an independent game development studio built on the belief that dreams are achievable, regardless of where you come from.",
        "Founded by a Dominican developer with a passion for technology, creativity and video games, our studio represents ambition, perseverance and the courage to build something meaningful from the ground up.",
        "We believe that your background, circumstances and resources should never define the limits of your potential."
      ],
      inspirationTitle: "Roots that inspire, not limit.",
      inspirationText:
        "Some of our projects are inspired by childhood memories, like the tazos that now live in DiskoVolt. But we also create entirely original games, worlds and experiences. Nostalgia is part of our creative inspiration, not the boundary of our imagination.",
      missionLabel: "Mission",
      mission:
        "To create original, innovative and memorable gaming experiences that entertain, connect and inspire people around the world to believe in their own potential and pursue their dreams.",
      visionLabel: "Vision",
      vision:
        "To become a globally recognized independent game studio that inspires future generations of creators, proving that extraordinary things can come from anywhere.",
      purposeEyebrow: "Our purpose",
      purposeTitle: "More than video games.",
      purpose: [
        "We want to build something that reminds people that their dreams are worth pursuing, no matter where their journey begins.",
        "Success is not reserved for those who start with advantages. Great ideas, creativity and determination can come from every corner of the world."
      ],
      valuesEyebrow: "Our core values",
      valuesTitle: "What drives us.",
      closing:
        "We don't just want people to play our games. We want them to look at what we've built and realize that their own dreams are possible too.",
      closingPrimary: "See our games",
      closingSecondary: "Email us"
    },
    contact: {
      metaTitle: "Contact · La Vuelta Labs",
      eyebrow: "Contact",
      title: "Get in touch",
      intro:
        "For support, press, partnerships or questions about our games, email us. We reply as soon as we can.",
      emailLabel: "Email",
      cta: "Send email",
      topicsTitle: "What's it about?",
      topics: [
        { label: "STOP support", subject: "Support · STOP" },
        { label: "¿Quién Soy? Biblia support", subject: "Support · ¿Quién Soy? Biblia" },
        { label: "DiskoVolt", subject: "DiskoVolt" },
        { label: "Press & partnerships", subject: "Press / partnership" }
      ]
    },
    support: {
      metaTitle: "STOP Support · La Vuelta Labs",
      eyebrow: "Support",
      title: "STOP Support",
      intro:
        "Need help with STOP, have a question, or want to report a bug? Email us and we'll review your message.",
      tipsTitle: "To help us help you faster, include:",
      tips: [
        "Your phone model and Android version.",
        "What you were doing when the problem happened.",
        "A screenshot, if you can."
      ],
      emailLabel: "Support email",
      appName: "App",
      developer: "Developer",
      cta: "Email support",
      subject: "Support · STOP"
    },
    footer: {
      tagline: "Independent game studio. Where you come from doesn't define how far you can go.",
      about: "About us",
      games: "Games",
      legal: "Legal",
      studio: "Studio",
      stopPrivacy: "STOP Privacy",
      stopTerms: "STOP Terms",
      biblePrivacy: "¿Quién Soy? Biblia Privacy",
      support: "STOP Support",
      contact: "Contact",
      rights: "All rights reserved."
    },
    notFound: {
      metaTitle: "Page not found · La Vuelta Labs",
      eyebrow: "Error 404",
      title: "This tazo landed face down.",
      text: "The page you're looking for doesn't exist or has moved.",
      cta: "Back to home"
    },
    common: {
      lastUpdated: "Last updated",
      backHome: "Back to home",
      newTab: "(opens in a new tab)"
    }
  }
};
