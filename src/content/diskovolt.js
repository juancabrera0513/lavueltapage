// DiskoVolt: facts come from the game's own design docs and in-game text.
// Keep the numbers here in step with the game.

const M = "/media/diskovolt";

export const DV_MEDIA = {
  keyart: `${M}/keyart.webp`,
  keyartSmall: `${M}/keyart-800.webp`,
  teaser: { es: `${M}/teaser-es.mp4`, en: `${M}/teaser-en.mp4` },
  poster: { es: `${M}/poster-es.webp`, en: `${M}/poster-en.webp` }
};

export const slammerImage = (id, size = "lg") =>
  size === "sm" ? `${M}/slammers/sm/${id}.webp` : `${M}/slammers/${id}.webp`;

// 20 slammers in 4 collections. `glow` tints the spotlight behind each disc.
export const SLAMMERS = [
  { id: "fire", collection: "elemental", glow: "#ff6a1a", es: "Fuego", en: "Fire" },
  { id: "water", collection: "elemental", glow: "#2aa8ff", es: "Agua", en: "Water" },
  { id: "earth", collection: "elemental", glow: "#d0904e", es: "Tierra", en: "Earth" },
  { id: "wind", collection: "elemental", glow: "#a9c7dd", es: "Viento", en: "Wind" },
  { id: "electricity", collection: "elemental", glow: "#4dd0ff", es: "Electricidad", en: "Electricity" },
  { id: "ice", collection: "elemental", glow: "#a8e6ff", es: "Hielo", en: "Ice" },
  { id: "nature", collection: "elemental", glow: "#3ccb6b", es: "Naturaleza", en: "Nature" },
  { id: "sun", collection: "cosmic", glow: "#ffb21a", es: "Sol", en: "Sun" },
  { id: "moon", collection: "cosmic", glow: "#d9dce6", es: "Luna", en: "Moon" },
  { id: "blackhole", collection: "cosmic", glow: "#8b5cf6", es: "Agujero Negro", en: "Black Hole" },
  { id: "galaxy", collection: "cosmic", glow: "#e056c8", es: "Galaxia", en: "Galaxy" },
  { id: "meteorite", collection: "cosmic", glow: "#ff8a3d", es: "Meteorito", en: "Meteorite" },
  { id: "cyberpunk", collection: "tech", glow: "#ff3dcb", es: "Cyberpunk", en: "Cyberpunk" },
  { id: "nuclearreactor", collection: "tech", glow: "#f7d417", es: "Reactor Nuclear", en: "Nuclear Reactor" },
  { id: "titanium", collection: "tech", glow: "#c9d3dd", es: "Titanio", en: "Titanium" },
  { id: "circuit", collection: "tech", glow: "#39d98a", es: "Circuito", en: "Circuit" },
  { id: "dragon", collection: "mythic", glow: "#e0402a", es: "Dragón", en: "Dragon" },
  { id: "phoenix", collection: "mythic", glow: "#ff8c1a", es: "Fénix", en: "Phoenix" },
  { id: "guardian", collection: "mythic", glow: "#e9c46a", es: "Guardián", en: "Guardian" },
  { id: "abyss", collection: "mythic", glow: "#d7263d", es: "Abismo", en: "Abyss" }
];

export const COLLECTION_IDS = ["elemental", "cosmic", "tech", "mythic"];

export const VENUES = [
  {
    id: "barrio",
    chapter: 1,
    duels: 2,
    rivals: ["Nico", "Yadiel"],
    mode: "stack",
    image: `${M}/venues/barrio.webp`,
    imageSmall: `${M}/venues/barrio-640.webp`
  },
  {
    id: "escuela",
    chapter: 2,
    duels: 2,
    rivals: ["Valeria", "Sora"],
    mode: "scatter",
    image: `${M}/venues/escuela.webp`,
    imageSmall: `${M}/venues/escuela-640.webp`
  },
  {
    id: "nacional",
    chapter: 3,
    duels: 4,
    rivals: ["Inés", "Ariel", "Marcos", "Camila"],
    image: `${M}/venues/nacional.webp`,
    imageSmall: `${M}/venues/nacional-640.webp`
  },
  {
    id: "mundial",
    chapter: 4,
    duels: 4,
    rivals: ["Noor", "Lina", "Mateo", "Ari"],
    image: `${M}/venues/mundial.webp`,
    imageSmall: `${M}/venues/mundial-640.webp`
  }
];

export const VOLT_ARENA = {
  image: `${M}/tables/volt-arena.webp`,
  imageSmall: `${M}/tables/volt-arena-800.webp`
};

export const TABLES = ["volcan", "mar", "bosque", "glaciar"].map((id) => ({
  id,
  image: `${M}/tables/${id}.webp`
}));

export const diskovolt = {
  es: {
    metaTitle: "DiskoVolt · Duelos de tazos con física real · La Vuelta Labs",
    metaDescription:
      "DiskoVolt es un juego de duelos de tazos con física real. Lanza el slammer, voltea la pila y colecciona 165 tazos del barrio al Mundial. En desarrollo para PC.",
    hero: {
      badge: "En desarrollo · PC",
      kicker: "¿Te acuerdas de los tazos?",
      tagline: "Lanza. Voltea. Colecciona.",
      text:
        "Apunta, elige la potencia y estrella el slammer contra la pila. Cada tazo que queda boca arriba es tuyo. Sin trucos ni animaciones guionizadas: cada tiro lo resuelve la física.",
      primary: "Ver el teaser",
      notify: "Avísame cuando salga",
      notifySubject: "Quiero saber cuando salga DiskoVolt",
      wishlist: "Agregar a la lista de deseos",
      discord: "Únete al Discord",
      kickstarter: "Apóyanos en Kickstarter",
      languages: "Español · English · Português"
    },
    stats: [
      { value: "165", label: "tazos para coleccionar" },
      { value: "15", label: "series de tazos" },
      { value: "20", label: "slammers" },
      { value: "12", label: "duelos de historia" },
      { value: "4", label: "sedes" }
    ],
    teaser: {
      title: "El teaser",
      play: "Reproducir el teaser",
      caption: "Mesa del Volcán · Modo Torre"
    },
    how: {
      eyebrow: "Cómo se juega",
      title: "Un solo tiro. Todo puede cambiar.",
      steps: [
        {
          title: "Apunta",
          text: "Marca el punto de impacto y ajusta el ángulo, la inclinación del slammer y la altura de salida."
        },
        {
          title: "Lanza",
          text: "Elige la potencia y suelta. Una cámara lenta breve te deja ver el golpe contra la pila."
        },
        {
          title: "Voltea y captura",
          text: "Los tazos que se asientan boca arriba dentro de la cancha son tuyos. Gana la partida al mejor de tres sets."
        }
      ],
      modesTitle: "Dos formas de jugar cada set",
      modes: {
        stack: {
          name: "Torre",
          goal: "Gana con 6",
          text: "Después de cada tiro, los tazos que no volteaste se vuelven a apilar. El primero en conseguir 6 gana el set.",
          tip: "Nico: «Apunta al borde y mira qué pasa con la torre.»"
        },
        scatter: {
          name: "Dispersos",
          goal: "Se juegan los 11",
          text: "Los tazos se quedan donde caen, con su posición y orientación. El set termina al recoger los 11 y gana quien tenga más.",
          tip: "Valeria: «Aquí jugamos Dispersos. Donde caiga, ahí se queda.»"
        }
      }
    },
    story: {
      eyebrow: "Modo Historia",
      title: "Del sueño al barrio. Del barrio al Mundial.",
      intro:
        "El estadio se prende. La grada grita tu nombre. Estás a punto de lanzar cuando suena la alarma. Abres los ojos. Abajo, en la cancha del barrio, ya se oye el golpe de los tazos.",
      chapter: "Capítulo",
      duels: "duelos",
      rivals: "Rivales",
      venues: {
        barrio: {
          name: "Barrio",
          title: "Del sueño al Barrio",
          text: "La Cafetería Capol, una media cancha de básquet y Nico esperando con su slammer en la mesa."
        },
        escuela: {
          name: "Escuela",
          title: "El reto del recreo",
          text: "Aulas, gimnasio y patio de recreo. Suena el timbre y aquí se juega Dispersos."
        },
        nacional: {
          name: "Nacional",
          title: "Competencia Nacional",
          text: "Gradas llenas y paneles del evento. Cuatro duelos por el título nacional."
        },
        mundial: {
          name: "Mundial",
          title: "Mundial DiskoVolt",
          text: "Un estadio nocturno con luces violetas y el trofeo al centro. El estadio de tu sueño vuelve a encenderse."
        }
      }
    },
    collection: {
      eyebrow: "Colección",
      title: "165 tazos. Cada uno se gana.",
      text:
        "Cinco series se desbloquean avanzando en la Historia. Otras diez se ganan jugando bien: cada pieza tiene su propia meta y puedes ver cuánto te falta en el Álbum.",
      storyLabel: "Series de Historia",
      storySeries: [
        { name: "Circuito", req: "Disponible desde el inicio" },
        { name: "La Esquina", req: "Vence a Nico en el Barrio" },
        { name: "Recreo", req: "Vence a Valeria en la Escuela" },
        { name: "Nacional", req: "Gana la Competencia Nacional" },
        { name: "Mundial", req: "Gana el Mundial DiskoVolt" }
      ],
      skillLabel: "Series de técnica y desafíos",
      skillSeries: [
        { name: "Pulso", req: "Completa tiros" },
        { name: "Vuelta", req: "Captura tazos" },
        { name: "Contacto", req: "Golpea un tazo directo con el slammer" },
        { name: "Cenit", req: "Impactos con ángulo de 80° o más" },
        { name: "Corte", req: "Impactos con inclinación de 20° o más" },
        { name: "Ráfaga", req: "Captura 3 o más tazos en un tiro" },
        { name: "Rescate", req: "Captura cuando quedan 3 o menos" },
        { name: "Fortaleza", req: "Gana sets de Torre" },
        { name: "Rastro", req: "Gana sets de Dispersos" },
        { name: "Podio", req: "Gana partidas" }
      ],
      workshopTitle: "El Taller",
      workshopText: "¿Duplicados? Fabrica diseños que aún no tienes. Siempre conservas una copia de cada tazo.",
      recipes: [
        { from: "4 comunes", to: "1 raro" },
        { from: "4 raros", to: "1 épico" },
        { from: "Logros", to: "Legendarios" }
      ]
    },
    slammers: {
      eyebrow: "Slammers",
      title: "Elige con qué golpear.",
      text: "Veinte slammers en cuatro colecciones. Todos con las mismas medidas: 45 mm de diámetro y 5 mm de grosor.",
      collections: {
        elemental: "Elemental",
        cosmic: "Cósmica",
        tech: "Tecnológica",
        mythic: "Mítica"
      },
      collectionOf: "Colección {name}",
      select: "Ver slammer"
    },
    physics: {
      eyebrow: "Física real",
      title: "Ningún tiro está guionizado.",
      text:
        "La pila, el slammer y la mesa son objetos físicos. El resultado sale de la masa, la velocidad, la fricción y el rebote, igual que en el recreo. Lo afinamos con cientos de tiros de prueba.",
      specs: [
        { value: "40 mm", label: "Tazo", detail: "1.5 mm de grosor · 2 g" },
        { value: "45 mm", label: "Slammer", detail: "5 mm de grosor · 26 g" },
        { value: "1000", label: "pasos por segundo", detail: "La simulación avanza en pasos de 1 ms" },
        { value: "11", label: "tazos por pila", detail: "La torre clásica de cada set" }
      ]
    },
    tables: {
      eyebrow: "Más canchas",
      title: "No todo pasa en la historia",
      text: "Además de las cuatro sedes del modo historia, DiskoVolt tiene canchas con su propio estilo. La más reciente es Volt Arena, un estadio en plena tormenta eléctrica.",
      names: { volcan: "Volcán", mar: "Mar", bosque: "Bosque", glaciar: "Glaciar" },
      voltArena: "Volt Arena",
      newBadge: "Nueva"
    },
    modes: {
      eyebrow: "Modos",
      title: "Juega como quieras",
      list: [
        { name: "Historia", text: "12 duelos en 4 sedes, con práctica antes de tu primer reto." },
        { name: "Contra la CPU", text: "Principiante o Competitivo. La CPU usa la misma física y cambia de estrategia cuando falla." },
        { name: "Duelo local", text: "Dos jugadores en la misma computadora, turnándose el mismo mouse." },
        { name: "Entrenamiento", text: "Practica tiros sin presión y repite el que quieras." }
      ],
      soon: "Próximamente",
      soonList: ["Juego en línea", "Competencias"]
    },
    cta: {
      title: "¿Listo para el primer tiro?",
      text: "DiskoVolt está en desarrollo. Escríbenos y te avisamos cuando puedas jugarlo."
    }
  },

  en: {
    metaTitle: "DiskoVolt · Tazo duels with real physics · La Vuelta Labs",
    metaDescription:
      "DiskoVolt is a tazo-dueling game with real physics. Throw the slammer, flip the stack and collect 165 tazos from the barrio to the Worlds. In development for PC.",
    hero: {
      badge: "In development · PC",
      kicker: "Remember tazos?",
      tagline: "Slam. Flip. Collect.",
      text:
        "Aim, set your power and smash the slammer into the stack. Every tazo that lands face up is yours. No tricks, no scripted animations: physics decides every throw.",
      primary: "Watch the teaser",
      notify: "Tell me when it's out",
      notifySubject: "Let me know when DiskoVolt launches",
      wishlist: "Add to wishlist",
      discord: "Join the Discord",
      kickstarter: "Back us on Kickstarter",
      languages: "Español · English · Português"
    },
    stats: [
      { value: "165", label: "tazos to collect" },
      { value: "15", label: "tazo series" },
      { value: "20", label: "slammers" },
      { value: "12", label: "story duels" },
      { value: "4", label: "venues" }
    ],
    teaser: {
      title: "The teaser",
      play: "Play the teaser",
      caption: "Volcano table · Stack mode"
    },
    how: {
      eyebrow: "How to play",
      title: "One throw. Anything can happen.",
      steps: [
        {
          title: "Aim",
          text: "Mark your impact point and tune the angle, the slammer's tilt and the release height."
        },
        {
          title: "Throw",
          text: "Pick your power and let go. A quick slow-mo lets you watch the hit land on the stack."
        },
        {
          title: "Flip and collect",
          text: "Tazos that settle face up inside the court are yours. Win the match best of three sets."
        }
      ],
      modesTitle: "Two ways to play every set",
      modes: {
        stack: {
          name: "Stack",
          goal: "First to 6",
          text: "After every throw, the tazos you didn't flip get restacked. First to collect 6 wins the set.",
          tip: "Nico: “Aim at the edge and see what happens to the stack.”"
        },
        scatter: {
          name: "Scatter",
          goal: "Play all 11",
          text: "Tazos stay where they land, position and all. The set ends once all 11 are collected, and whoever has more wins.",
          tip: "Valeria: “We play Scatter here. Where it lands is where it stays.”"
        }
      }
    },
    story: {
      eyebrow: "Story mode",
      title: "From the dream to the barrio. From the barrio to the Worlds.",
      intro:
        "The stadium lights up. The crowd chants your name. Just as you're about to throw, the alarm goes off. You open your eyes. Down at the barrio court, you can already hear tazos clacking.",
      chapter: "Chapter",
      duels: "duels",
      rivals: "Rivals",
      venues: {
        barrio: {
          name: "Barrio",
          title: "From the dream to the Barrio",
          text: "Cafetería Capol, a half basketball court and Nico waiting with his slammer on the table."
        },
        escuela: {
          name: "School",
          title: "The recess challenge",
          text: "Classrooms, a gym and the schoolyard. The bell rings, and here they play Scatter."
        },
        nacional: {
          name: "Nationals",
          title: "National Championship",
          text: "Packed stands and event screens. Four duels for the national title."
        },
        mundial: {
          name: "Worlds",
          title: "DiskoVolt World Championship",
          text: "A night stadium with violet lights and the trophy in the middle. The stadium from your dream lights up again."
        }
      }
    },
    collection: {
      eyebrow: "Collection",
      title: "165 tazos. You earn every one.",
      text:
        "Five series unlock as you progress through the Story. Ten more are earned by playing well: every piece has its own goal, and the Album shows how close you are.",
      storyLabel: "Story series",
      storySeries: [
        { name: "Circuit", req: "Available from the start" },
        { name: "La Esquina", req: "Beat Nico in the Barrio" },
        { name: "Recess", req: "Beat Valeria at School" },
        { name: "Nationals", req: "Win the National Championship" },
        { name: "Worlds", req: "Win the DiskoVolt World Championship" }
      ],
      skillLabel: "Skill and challenge series",
      skillSeries: [
        { name: "Pulse", req: "Complete throws" },
        { name: "Flip", req: "Collect tazos" },
        { name: "Contact", req: "Hit a tazo directly with the slammer" },
        { name: "Zenith", req: "Hits at 80° or steeper" },
        { name: "Cut", req: "Hits with at least 20° tilt" },
        { name: "Burst", req: "Collect 3 or more tazos in one throw" },
        { name: "Rescue", req: "Collect with 3 or fewer left in play" },
        { name: "Fortress", req: "Win Stack sets" },
        { name: "Trail", req: "Win Scatter sets" },
        { name: "Podium", req: "Win matches" }
      ],
      workshopTitle: "The Workshop",
      workshopText: "Got duplicates? Craft designs you don't have yet. You always keep one copy of every tazo.",
      recipes: [
        { from: "4 commons", to: "1 rare" },
        { from: "4 rares", to: "1 epic" },
        { from: "Achievements", to: "Legendaries" }
      ]
    },
    slammers: {
      eyebrow: "Slammers",
      title: "Pick what you hit with.",
      text: "Twenty slammers across four collections. All built to the same spec: 45 mm across and 5 mm thick.",
      collections: {
        elemental: "Elemental",
        cosmic: "Cosmic",
        tech: "Tech",
        mythic: "Mythic"
      },
      collectionOf: "{name} collection",
      select: "View slammer"
    },
    physics: {
      eyebrow: "Real physics",
      title: "No throw is scripted.",
      text:
        "The stack, the slammer and the table are all physical objects. The outcome comes from mass, speed, friction and bounce, just like at recess. We tuned it over hundreds of test throws.",
      specs: [
        { value: "40 mm", label: "Tazo", detail: "1.5 mm thick · 2 g" },
        { value: "45 mm", label: "Slammer", detail: "5 mm thick · 26 g" },
        { value: "1000", label: "steps per second", detail: "The simulation runs in 1 ms steps" },
        { value: "11", label: "tazos per stack", detail: "The classic stack every set" }
      ]
    },
    tables: {
      eyebrow: "More courts",
      title: "Not everything happens in the story",
      text: "Beyond the four story venues, DiskoVolt has courts with a style all their own. The newest one is Volt Arena, a stadium in the middle of an electric storm.",
      names: { volcan: "Volcano", mar: "Sea", bosque: "Forest", glaciar: "Glacier" },
      voltArena: "Volt Arena",
      newBadge: "New"
    },
    modes: {
      eyebrow: "Modes",
      title: "Play your way",
      list: [
        { name: "Story", text: "12 duels across 4 venues, with practice before your first challenge." },
        { name: "Versus CPU", text: "Beginner or Competitive. The CPU uses the same physics and changes strategy when it misses." },
        { name: "Local duel", text: "Two players on one computer, sharing the same mouse." },
        { name: "Training", text: "Practice throws with no pressure and replay any shot." }
      ],
      soon: "Coming soon",
      soonList: ["Online play", "Tournaments"]
    },
    cta: {
      title: "Ready for your first throw?",
      text: "DiskoVolt is in development. Email us and we'll let you know when you can play it."
    }
  }
};
