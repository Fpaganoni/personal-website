import type { Translations } from "../types";

const en = {
  title: "Contact",
  subtitle:
    "Do you have a project in mind? I'd love to hear about it. Contact me and let's work together.",
  infoTitle: "Contact Information",
  info: {
    email: "Email",
    phone: "Phone",
    location: "Location",
    locationValue: "Ans, Belgium",
  },
  whyTitle: "Why work with me?",
  whyItems: [
    "Clear and consistent communication",
    "On-time project delivery",
    "Clean and well-documented code",
    "Post-launch support",
  ],
  formTitle: "Send me a message",
  formDescription: "Fill out the form and I'll get back to you as soon as possible.",
  fields: {
    name: "Name",
    email: "Email",
    message: "Message",
  },
  submit: "Send Message",
  status: {
    sending: "Sending...",
    success: "Message sent successfully!",
    error: "Error sending message.",
    networkError: "Internal error sending message.",
  },
};

export type ContactDictionary = typeof en;

export type ContactStatus = keyof ContactDictionary["status"];

export const contact: Translations<ContactDictionary> = {
  en,
  es: {
    title: "Contacto",
    subtitle:
      "¿Tienes un proyecto en mente? Me encantaría conocerlo. Contáctame y trabajemos juntos.",
    infoTitle: "Información de contacto",
    info: {
      email: "Email",
      phone: "Teléfono",
      location: "Ubicación",
      locationValue: "Ans, Bélgica",
    },
    whyTitle: "¿Por qué trabajar conmigo?",
    whyItems: [
      "Comunicación clara y constante",
      "Entrega de proyectos en tiempo",
      "Código limpio y bien documentado",
      "Soporte post-lanzamiento",
    ],
    formTitle: "Envíame un mensaje",
    formDescription: "Completa el formulario y te responderé lo antes posible.",
    fields: {
      name: "Nombre",
      email: "Email",
      message: "Mensaje",
    },
    submit: "Enviar mensaje",
    status: {
      sending: "Enviando...",
      success: "¡Mensaje enviado con éxito!",
      error: "Error al enviar el mensaje.",
      networkError: "Error interno al enviar el mensaje.",
    },
  },
  fr: {
    title: "Contact",
    subtitle:
      "Vous avez un projet en tête ? J'aimerais beaucoup en savoir plus. Contactez-moi et travaillons ensemble.",
    infoTitle: "Coordonnées",
    info: {
      email: "E-mail",
      phone: "Téléphone",
      location: "Localisation",
      locationValue: "Ans, Belgique",
    },
    whyTitle: "Pourquoi travailler avec moi ?",
    whyItems: [
      "Communication claire et régulière",
      "Livraison des projets dans les délais",
      "Code propre et bien documenté",
      "Support après la mise en ligne",
    ],
    formTitle: "Envoyez-moi un message",
    formDescription: "Remplissez le formulaire et je vous répondrai dès que possible.",
    fields: {
      name: "Nom",
      email: "E-mail",
      message: "Message",
    },
    submit: "Envoyer le message",
    status: {
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès !",
      error: "Erreur lors de l'envoi du message.",
      networkError: "Erreur interne lors de l'envoi du message.",
    },
  },
};
