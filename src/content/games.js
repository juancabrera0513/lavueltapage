// Mobile games: STOP and ¿Quién Soy? Biblia. Shared shape, rendered by pages/GamePage.jsx.
import { BIBLE_PLAY_STORE_URL, STOP_PLAY_STORE_URL } from "./links";

export const games = {
  stop: {
    id: "stop",
    theme: "stop",
    name: "STOP",
    icon: "/media/stop/icon.webp",
    storeUrl: STOP_PLAY_STORE_URL,
    links: { privacy: "/privacy/stop", terms: "/terms/stop", support: "/support/stop" },
    screens: [
      { src: "/media/stop/screen-hero.webp", w: 273, h: 592 },
      { src: "/media/stop/screen-2.webp", w: 136, h: 296 },
      { src: "/media/stop/screen-3.webp", w: 136, h: 296 }
    ],
    es: {
      metaTitle: "STOP · Juego de palabras en español · La Vuelta Labs",
      metaDescription:
        "STOP es el clásico juego de palabras en español: una letra, varias categorías y un reloj en contra. Gratis en Google Play.",
      eyebrow: "Juego de palabras · Android",
      tagline: "Una letra. Muchas categorías. Un reloj en contra.",
      intro:
        "El clásico juego de palabras de toda la vida, ahora en tu teléfono. Recibe una letra al azar, llena las categorías antes que tus rivales de IA y suma puntos ronda tras ronda.",
      storeCta: "Descárgalo en Google Play",
      howTitle: "Cómo se juega",
      how: [
        { title: "Prepara la partida", text: "Elige tu nombre, cuántas rondas quieres y contra cuántos rivales de IA juegas." },
        { title: "Recibe la letra", text: "Cada ronda empieza con una letra al azar y las categorías en pantalla." },
        { title: "Escribe rápido", text: "Nombre, país, animal, color… Responde todo antes de que alguien diga STOP." },
        { title: "Suma y gana monedas", text: "Puntúa tus respuestas, revisa tu desempeño y gana monedas en cada partida." }
      ],
      featuresTitle: "Lo que trae",
      features: [
        { title: "Hasta 3 rivales de IA", text: "Juega contra una, dos o tres IA a la vez." },
        { title: "Tres dificultades", text: "Fácil, Normal o Difícil: la IA responde más rápido en niveles altos." },
        { title: "Rondas a tu medida", text: "Tú decides cuántas rondas dura cada partida." },
        { title: "Monedas y recompensas", text: "Gana monedas al completar partidas, ganar rondas y acertar respuestas." },
        { title: "Paquetes de categorías", text: "Desbloquea nuevas categorías para variar tus partidas." },
        { title: "Anuncios opcionales", text: "Ver un anuncio es opcional y solo sirve para ganar monedas extra." }
      ],
      galleryTitle: "Capturas",
      screenAlts: ["Ronda preparada con la letra J", "Configuración de partida contra la IA", "Resultado final con recompensas"],
      nextTitle: "Lo que viene",
      nextText: "Estamos trabajando en un modo para jugar con amigos y en línea.",
      legalTitle: "Información",
      privacy: "Política de privacidad",
      terms: "Términos de uso",
      support: "Soporte"
    },
    en: {
      metaTitle: "STOP · Spanish word game · La Vuelta Labs",
      metaDescription:
        "STOP is the classic Spanish word game: one letter, a handful of categories and a ticking clock. Free on Google Play.",
      eyebrow: "Word game · Android",
      tagline: "One letter. Lots of categories. A ticking clock.",
      intro:
        "The classic word game everyone grew up with, now on your phone. Get a random letter, fill in the categories before your AI rivals do and rack up points round after round.",
      storeCta: "Get it on Google Play",
      howTitle: "How to play",
      how: [
        { title: "Set up the match", text: "Pick your name, how many rounds to play and how many AI rivals to face." },
        { title: "Get your letter", text: "Every round starts with a random letter and the categories on screen." },
        { title: "Type fast", text: "Name, country, animal, color… Answer everything before someone calls STOP." },
        { title: "Score and earn coins", text: "Score your answers, check your stats and earn coins every match." }
      ],
      featuresTitle: "What's inside",
      features: [
        { title: "Up to 3 AI rivals", text: "Play against one, two or three AIs at once." },
        { title: "Three difficulties", text: "Easy, Normal or Hard: the AI answers faster at higher levels." },
        { title: "Your match, your length", text: "You choose how many rounds each match lasts." },
        { title: "Coins and rewards", text: "Earn coins for finishing matches, winning rounds and correct answers." },
        { title: "Category packs", text: "Unlock new categories to keep your matches fresh." },
        { title: "Optional ads", text: "Watching an ad is optional and only gives you bonus coins." }
      ],
      galleryTitle: "Screenshots",
      screenAlts: ["Round ready with the letter J", "Match setup against the AI", "Final results with rewards"],
      nextTitle: "Coming up",
      nextText: "We're working on a mode to play with friends and online.",
      legalTitle: "Info",
      privacy: "Privacy policy",
      terms: "Terms of use",
      support: "Support"
    }
  },

  bible: {
    id: "bible",
    theme: "bible",
    name: "¿Quién Soy? Biblia",
    icon: "/media/biblia/icon.webp",
    storeUrl: BIBLE_PLAY_STORE_URL,
    links: { privacy: "/privacy/quien-soy-biblia" },
    screens: [
      { src: "/media/biblia/screen-hero.webp", w: 266, h: 592 },
      { src: "/media/biblia/screen-2.webp", w: 133, h: 296 },
      { src: "/media/biblia/screen-3.webp", w: 133, h: 296 }
    ],
    es: {
      metaTitle: "¿Quién Soy? Biblia · Trivia de personajes bíblicos · La Vuelta Labs",
      metaDescription:
        "Adivina el personaje de la Biblia a partir de sus pistas. Trivia bíblica para jugar solo o en grupo. Gratis en Google Play.",
      eyebrow: "Trivia bíblica · Android",
      tagline: "Lee la pista. Adivina el personaje.",
      intro:
        "Un juego de adivinanzas sobre los personajes de la Biblia. Cada pista pone a prueba tu memoria y lo que sabes de sus historias. Al acertar, ves la referencia bíblica para seguir leyendo.",
      storeCta: "Descárgalo en Google Play",
      howTitle: "Cómo se juega",
      how: [
        { title: "Arma tu partida", text: "Elige el modo, la dificultad, el testamento y la categoría de personajes." },
        { title: "Lee la pista", text: "«Dios me pidió construir algo muy grande.» ¿Quién soy?" },
        { title: "Elige tu respuesta", text: "Cuatro opciones, una correcta. Piensa antes de tocar." },
        { title: "Descubre la cita", text: "Al responder ves el personaje y la referencia bíblica, como Génesis 6-9." }
      ],
      featuresTitle: "Lo que trae",
      features: [
        { title: "Sin tiempo o contrarreloj", text: "Juega con calma o con el reloj en contra." },
        { title: "Cuatro dificultades", text: "Mixta, Fácil, Intermedio y Difícil." },
        { title: "Toda la Biblia o por testamento", text: "Antiguo Testamento, Nuevo Testamento o todo junto." },
        { title: "Categorías de personajes", text: "Mujeres, profetas, discípulos, reyes y líderes." },
        { title: "Pasar y jugar", text: "Dos jugadores en el mismo teléfono, turnándose." },
        { title: "Logros y récords", text: "Tu progreso se guarda en tu teléfono. Sin cuentas ni registros." }
      ],
      galleryTitle: "Capturas",
      screenAlts: ["Pregunta con cuatro opciones", "Configuración de nueva partida", "Respuesta correcta revelada"],
      nextTitle: "Lo que viene",
      nextText: "Más personajes y niveles en próximas actualizaciones.",
      legalTitle: "Información",
      privacy: "Política de privacidad"
    },
    en: {
      metaTitle: "¿Quién Soy? Biblia · Bible character trivia · La Vuelta Labs",
      metaDescription:
        "Guess the Bible character from their clues. Bible trivia to play solo or with friends. Free on Google Play.",
      eyebrow: "Bible trivia · Android",
      tagline: "Read the clue. Guess the character.",
      intro:
        "A guessing game about the people of the Bible. Every clue tests your memory and what you know of their stories. Get it right and you'll see the Bible reference so you can keep reading.",
      storeCta: "Get it on Google Play",
      howTitle: "How to play",
      how: [
        { title: "Set up your game", text: "Choose the mode, difficulty, testament and character category." },
        { title: "Read the clue", text: "“God asked me to build something very big.” Who am I?" },
        { title: "Pick your answer", text: "Four options, one right answer. Think before you tap." },
        { title: "See the reference", text: "After answering you see the character and the reference, like Genesis 6-9." }
      ],
      featuresTitle: "What's inside",
      features: [
        { title: "Untimed or time attack", text: "Play at your own pace or race the clock." },
        { title: "Four difficulties", text: "Mixed, Easy, Intermediate and Hard." },
        { title: "Whole Bible or by testament", text: "Old Testament, New Testament or both." },
        { title: "Character categories", text: "Women, prophets, disciples, kings and leaders." },
        { title: "Pass and play", text: "Two players on one phone, taking turns." },
        { title: "Achievements and records", text: "Progress is saved on your phone. No accounts, no sign-ups." }
      ],
      galleryTitle: "Screenshots",
      screenAlts: ["Question with four options", "New game setup", "Correct answer revealed"],
      nextTitle: "Coming up",
      nextText: "More characters and levels in future updates.",
      legalTitle: "Info",
      privacy: "Privacy policy"
    }
  }
};
