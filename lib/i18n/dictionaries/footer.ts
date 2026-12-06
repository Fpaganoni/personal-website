import type { Translations } from "../types";

const en = {
  description: "Full Stack Developer passionate about creating exceptional digital experiences.",
  quickLinks: "Quick Links",
  servicesTitle: "Services",
  services: ["Web Development", "UI/UX Design", "Mobile Applications", "Technical Consulting"],
  madeWith: "Made with",
  madeBy: "by Franco Paganoni © 2026",
};

export type FooterDictionary = typeof en;

export const footer: Translations<FooterDictionary> = {
  en,
  es: {
    description: "Desarrollador Full Stack apasionado por crear experiencias digitales excepcionales.",
    quickLinks: "Enlaces rápidos",
    servicesTitle: "Servicios",
    services: ["Desarrollo web", "Diseño UI/UX", "Aplicaciones móviles", "Consultoría técnica"],
    madeWith: "Hecho con",
    madeBy: "por Franco Paganoni © 2026",
  },
  fr: {
    description:
      "Développeur Full Stack passionné par la création d'expériences numériques exceptionnelles.",
    quickLinks: "Liens rapides",
    servicesTitle: "Services",
    services: ["Développement web", "Design UI/UX", "Applications mobiles", "Conseil technique"],
    madeWith: "Fait avec",
    madeBy: "par Franco Paganoni © 2026",
  },
};
