import type { Translations } from "../types";

const en = {
  title: "Skills",
  subtitle: "Technologies and tools that I master to create complete digital solutions.",
  categories: {
    frontend: "Frontend",
    backend: "Backend",
    tools: "Tools & Others",
  },
  ai: "AI",
};

export type SkillsDictionary = typeof en;

export const skills: Translations<SkillsDictionary> = {
  en,
  es: {
    title: "Habilidades",
    subtitle: "Tecnologías y herramientas que domino para crear soluciones digitales completas.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      tools: "Herramientas y otros",
    },
    ai: "IA",
  },
  fr: {
    title: "Compétences",
    subtitle: "Technologies et outils que je maîtrise pour créer des solutions numériques complètes.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      tools: "Outils et autres",
    },
    ai: "IA",
  },
};
