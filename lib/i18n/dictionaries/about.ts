import type { Translations } from "../types";

const en = {
  title: "About me",
  intro:
    "I am a Full Stack Developer specializing in React and TypeScript, passionate about building robust and scalable web solutions. My focus is on creating clean, modular, and high-quality code, applying best practices at every stage of the development lifecycle.",
  storyTitle: "My story",
  story: [
    "I've always been super curious about how tech works. I started out building simple websites, but soon found my real passion was full-stack development, creating robust, real-world solutions. That's why I specialize in React and TypeScript; they're the tools that help me build things efficiently.",
    "Working on a bunch of different projects, from freelance gigs to a bootcamp team, taught me a lot. I learned that teamwork is key, and I got used to working in agile environments. I'm all about writing clean, modular code that's easy to scale and maintain, and I stick to best practices in everything I do.",
    "Today, I'm all about continuous learning and using the best tools out there. I see AI as a partner, not a replacement, that helps me optimize my workflow so I can focus on the cool, complex stuff. My ultimate goal is to team up with people who have big ideas to make a real, lasting impact.",
  ],
  features: {
    fullStack: {
      title: "Full Stack Development",
      description: "Frontend and backend experience with modern technologies",
    },
    design: {
      title: "UI/UX Design",
      description: "Creating intuitive interfaces and exceptional user experiences",
    },
    performance: {
      title: "Performance",
      description: "Optimizing applications for maximum speed and efficiency",
    },
    collaboration: {
      title: "Collaboration",
      description: "Effective work in agile teams and clear communication",
    },
  },
};

export type AboutDictionary = typeof en;

export const about: Translations<AboutDictionary> = {
  en,
  es: {
    title: "Sobre mí",
    intro:
      "Soy Desarrollador Full Stack especializado en React y TypeScript, apasionado por construir soluciones web robustas y escalables. Mi enfoque está en crear código limpio, modular y de alta calidad, aplicando buenas prácticas en cada etapa del ciclo de desarrollo.",
    storyTitle: "Mi historia",
    story: [
      "Siempre tuve mucha curiosidad por cómo funciona la tecnología. Empecé creando sitios web simples, pero pronto descubrí que mi verdadera pasión era el desarrollo full stack: crear soluciones robustas para problemas reales. Por eso me especializo en React y TypeScript; son las herramientas que me permiten construir de forma eficiente.",
      "Trabajar en proyectos muy distintos, desde trabajos freelance hasta un equipo en un bootcamp, me enseñó mucho. Aprendí que el trabajo en equipo es clave y me acostumbré a trabajar en entornos ágiles. Me enfoco en escribir código limpio y modular, fácil de escalar y mantener, y aplico buenas prácticas en todo lo que hago.",
      "Hoy me enfoco en el aprendizaje continuo y en usar las mejores herramientas disponibles. Veo la IA como una aliada, no como un reemplazo: me ayuda a optimizar mi flujo de trabajo para concentrarme en los desafíos más interesantes y complejos. Mi objetivo es sumarme a personas con grandes ideas para generar un impacto real y duradero.",
    ],
    features: {
      fullStack: {
        title: "Desarrollo Full Stack",
        description: "Experiencia en frontend y backend con tecnologías modernas",
      },
      design: {
        title: "Diseño UI/UX",
        description: "Creación de interfaces intuitivas y experiencias de usuario excepcionales",
      },
      performance: {
        title: "Rendimiento",
        description: "Optimización de aplicaciones para máxima velocidad y eficiencia",
      },
      collaboration: {
        title: "Colaboración",
        description: "Trabajo efectivo en equipos ágiles y comunicación clara",
      },
    },
  },
  fr: {
    title: "À propos de moi",
    intro:
      "Je suis développeur Full Stack spécialisé en React et TypeScript, passionné par la création de solutions web robustes et évolutives. Je m'attache à écrire un code propre, modulaire et de haute qualité, en appliquant les bonnes pratiques à chaque étape du cycle de développement.",
    storyTitle: "Mon parcours",
    story: [
      "J'ai toujours été très curieux de comprendre comment fonctionne la technologie. J'ai commencé par créer des sites web simples, mais j'ai vite découvert que ma vraie passion était le développement full stack : concevoir des solutions robustes pour des problèmes concrets. C'est pourquoi je me spécialise en React et TypeScript ; ce sont les outils qui me permettent de construire efficacement.",
      "Travailler sur des projets très variés, des missions freelance à un projet d'équipe en bootcamp, m'a beaucoup appris. J'ai compris que le travail d'équipe est essentiel et je me suis habitué aux environnements agiles. J'écris un code propre et modulaire, facile à faire évoluer et à maintenir, et j'applique les bonnes pratiques dans tout ce que je fais.",
      "Aujourd'hui, je mise sur l'apprentissage continu et sur les meilleurs outils disponibles. Je vois l'IA comme un partenaire, pas comme un remplaçant : elle m'aide à optimiser mon flux de travail pour me concentrer sur les défis les plus intéressants et complexes. Mon objectif est de collaborer avec des personnes porteuses de grandes idées pour créer un impact réel et durable.",
    ],
    features: {
      fullStack: {
        title: "Développement Full Stack",
        description: "Expérience frontend et backend avec des technologies modernes",
      },
      design: {
        title: "Design UI/UX",
        description: "Création d'interfaces intuitives et d'expériences utilisateur exceptionnelles",
      },
      performance: {
        title: "Performance",
        description: "Optimisation des applications pour une vitesse et une efficacité maximales",
      },
      collaboration: {
        title: "Collaboration",
        description: "Travail efficace en équipes agiles et communication claire",
      },
    },
  },
};
