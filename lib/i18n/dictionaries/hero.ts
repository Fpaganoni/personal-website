import type { Translations } from "../types";

const en = {
  greeting: "Hello there, I'm",
  role: "Full Stack Developer",
  description:
    "I create exceptional digital experiences by combining clean code with intuitive design. Specializing in React, TypeScript, Next.js, and modern technologies.",
  contactMe: "Contact me",
  downloadCv: "Download CV",
  emailSubject: "Professional Inquiry",
  emailBody: "Hello, I would like to contact you about...",
  sendEmail: "Send email",
  profileAlt: "Profile photo",
};

export type HeroDictionary = typeof en;

export const hero: Translations<HeroDictionary> = {
  en,
  es: {
    greeting: "Hola, soy",
    role: "Desarrollador Full Stack",
    description:
      "Creo experiencias digitales excepcionales combinando código limpio con un diseño intuitivo. Especializado en React, TypeScript, Next.js y tecnologías modernas.",
    contactMe: "Contáctame",
    downloadCv: "Descargar CV",
    emailSubject: "Consulta profesional",
    emailBody: "Hola, me gustaría contactarte sobre...",
    sendEmail: "Enviar email",
    profileAlt: "Foto de perfil",
  },
  fr: {
    greeting: "Bonjour, je suis",
    role: "Développeur Full Stack",
    description:
      "Je crée des expériences numériques exceptionnelles en alliant un code propre à un design intuitif. Spécialisé en React, TypeScript, Next.js et technologies modernes.",
    contactMe: "Me contacter",
    downloadCv: "Télécharger le CV",
    emailSubject: "Demande professionnelle",
    emailBody: "Bonjour, je souhaiterais vous contacter au sujet de...",
    sendEmail: "Envoyer un e-mail",
    profileAlt: "Photo de profil",
  },
};
