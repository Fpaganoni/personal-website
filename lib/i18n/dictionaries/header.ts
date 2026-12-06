import type { Translations } from "../types";

const en = {
  brand: "Portfolio",
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
  },
  openMenu: "Open menu",
  closeMenu: "Close menu",
  language: "Language",
};

export type HeaderDictionary = typeof en;

export const header: Translations<HeaderDictionary> = {
  en,
  es: {
    brand: "Portafolio",
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      skills: "Habilidades",
      contact: "Contacto",
    },
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
  },
  fr: {
    brand: "Portfolio",
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
    },
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
  },
};
