import type { Translations } from "../types";

const en = {
  title: "My Projects",
  subtitle:
    "A selection of projects that demonstrate my skills and experience in web development and interface design.",
  viewProject: "See Project",
  viewCode: "Code",
  items: {
    stickTransfer: {
      title: "Stick Transfer",
      description:
        "This project is a professional recruitment and networking platform designed to seamlessly connect sports clubs, trainers, and coaches with global job opportunities. It serves as a dedicated hub within the sports industry, empowering clubs to discover top-tier talent and professionals to advance their careers through a highly intuitive user experience. The frontend is architected with Next.js, React, and Tailwind CSS, integrating Radix UI to deliver an accessible, performant, and responsive interface enriched by fluid micro-animations using Framer Motion. Under the hood, the application leverages a robust GraphQL architecture, utilizing React Query for optimized data fetching and caching, paired with Zustand for streamlined global state management. Furthermore, it incorporates real-time capabilities via Socket.io and features comprehensive internationalization (i18n) to cater to a diverse, worldwide audience. This project highlights my proficiency in building sophisticated, enterprise-grade frontend ecosystems that prioritize both exceptional developer experience and premium, user-centric design.",
    },
    stickXpeditions: {
      title: "Stick Xpeditions",
      description:
        "This project is a marketing landing page for Stick Xpeditions, connecting field hockey clubs and teams across Belgium and Argentina through international tours, camps, and cultural exchange programs. Its core objective is lead conversion — turning club and team inquiries into booked tour packages through a clear, mobile-first contact flow. The frontend is built with Next.js (App Router), React, and TypeScript, styled with Tailwind CSS v4 and shadcn/ui components for a polished, accessible interface. The site ships a custom-built i18n system supporting Spanish, French, and English, letting content adapt to visitors across regions without external translation libraries. A hand-built photo gallery with a modal carousel (keyboard navigation, category badges) and a serverless contact form integration via Resend — complete with spam-guard honeypot logic — round out the user-facing features. This project showcases my ability to deliver a production-ready, multi-language marketing site with tight attention to conversion-focused UX and lean, dependency-conscious frontend architecture.",
    },
    aurum: {
      title: "Aurum",
      description:
        "Aurum is a wealth management SaaS with a Spanish-language marketing site and authenticated dashboard, built to showcase a polished, animation-rich financial product. The landing page combines a pinned, scroll-scrubbed 3D hero (react-three-fiber/drei, GSAP, Lenis smooth scroll) with a dollar-sign particle morph, alongside integration, security, and pricing sections. The dashboard renders net worth tracking, income/expense charts (Recharts), asset cards, and quick stats, plus an AI Advisor chat widget (currently mocked, structured for a real LLM swap). Built with Next.js 16 App Router, React 19, and TypeScript, styled with Tailwind CSS v4 and shadcn/ui (new-york style) on CSS-variable/oklch design tokens with dark mode. Locale-aware routing (`app/[locale]/`) is powered by next-intl for Spanish/English support. This project demonstrates my ability to blend high-craft frontend motion/3D work with a data-dense dashboard UI on a lean, mocked-data architecture.",
    },
    trendify: {
      title: "Modern E-commerce Trendify Store",
      description:
        "This project is a comprehensive full-stack e-commerce platform that handles everything from product display to order fulfillment. It features a fully functional shopping cart, secure payment integration, and an inventory management system. The user interface, built with Next.js, React and Tailwind CSS, ensures a modern and responsive experience. On the backend, Node.js and WordPress as a serverless, provide robust performance, while PostgreSQL ensures reliable data persistence. TypeScript adds static type safety across both the frontend and backend, improving maintainability and scalability.",
    },
    personalTrainer: {
      title: "Personal Trainer Website",
      description:
        "This project is a modern, high-performance landing page designed for a personal trainer to showcase their services, credentials, and coaching methodology. Built with Next.js and React, the platform offers a seamless and responsive user experience across all devices. The interface features sleek, dynamic scroll animations powered by Framer Motion, while Tailwind CSS provides a clean and highly scalable design system. The application emphasizes accessibility and fast load times, seamlessly connecting potential clients through direct WhatsApp integration. TypeScript is utilized throughout the codebase to ensure robust type safety and maintainability.",
    },
    tattooStudio: {
      title: "Tattoo Studio Landing Page",
      description:
        "The Tattoo Booking System is a full-stack web application for managing appointments in tattoo studios. It allows clients to register and autonomously manage their appointments. The project is built with React.js on the frontend, and a backend with Node.js, Express, and TypeScript, connected to a PostgreSQL database. This system demonstrates my ability to develop a complete and efficient software architecture.",
    },
    cryptoMate: {
      title: "Crypto Mate Website",
      description:
        "CryptoMate is a modern, responsive landing page for a community-driven Solana meme token. Built with Next.js (app router) and TypeScript, it features accessible Radix UI components, dark-mode, and interactive tokenomics charts. The design emphasizes user engagement and clarity, showcasing the token's unique features and community focus.",
    },
    ecommerce: {
      title: "E-commerce Platform",
      description:
        "This is a comprehensive full-stack e-commerce platform that handles everything from product display to order fulfillment. Built with modern technologies like Next.js and Node.js, it includes a fully functional shopping cart, secure payment integration, and a powerful inventory management system. The user interface is crafted with React and Tailwind CSS to be both elegant and responsive, ensuring a smooth experience for both customers and administrators.",
    },
    loopstudios: {
      title: "Loopstudios Website",
      description:
        "Loopstudios Landing Page — A modern and responsive landing page created for a Frontend Mentor challenge. Built with HTML5, CSS3, Flexbox, and Grid, it showcases strong front-end development and responsive design skills, featuring adaptive images, smooth animations, and a consistent design system for optimal user experience.",
    },
    roomHomepage: {
      title: "Room Homepage",
      description:
        "Full frontend development of an e-commerce product page. This project emphasizes pixel-perfect design and adaptability across multiple devices. I utilized HTML and CSS for structure and styling (adopting a mobile-first approach), along with vanilla JavaScript to implement the product image carousel and manage core UI interactions.",
    },
    nftCard: {
      title: "NFT Responsive Card 3D",
      description:
        "This is a responsive NFT preview card built using HTML, CSS and JavaScript as part of a frontend learning challenge. It features a clean, modern design showcasing an NFT with hover and 3D effects, mobile responsiveness.",
    },
    incidentManagement: {
      title: "Incident Management Application",
      description:
        "Incident Management Application This repository contains a modern and comprehensive web application for managing and resolving incidents. Created by a team of developers to optimize the support workflow, this tool allows users to report problems and enables support agents to efficiently manage, assign, and track them.",
    },
    clipboard: {
      title: "Clipboard Landing Page",
      description:
        "Modern landing page responsive that highlights clean visuals and a simple UX—perfect demo or template. Built with HTML5 and CSS3, it features a mobile-first design, Flexbox layout, and adaptive images for optimal viewing across devices.",
    },
    insure: {
      title: "Insure Landing Page",
      description:
        "This is a responsive insurance company landing page built as a Frontend Mentor challenge. The project demonstrates modern web development practices with Mobile-first Responsive Design, Semantic HTML5, CSS Custom Properties, Flexbox Layout, Professional Design, Complete Navigation, Feature Highlights.",
    },
  },
};

export type ProjectsDictionary = typeof en;

export type ProjectKey = keyof ProjectsDictionary["items"];

export const projects: Translations<ProjectsDictionary> = {
  en,
  es: {
    title: "Mis Proyectos",
    subtitle:
      "Una selección de proyectos que demuestran mis habilidades y experiencia en desarrollo web y diseño de interfaces.",
    viewProject: "Ver proyecto",
    viewCode: "Código",
    items: {
      stickTransfer: {
        title: "Stick Transfer",
        description:
          "Este proyecto es una plataforma profesional de reclutamiento y networking diseñada para conectar clubes deportivos, entrenadores y técnicos con oportunidades laborales en todo el mundo. Funciona como un espacio dedicado dentro de la industria del deporte, que permite a los clubes descubrir talento de primer nivel y a los profesionales impulsar sus carreras mediante una experiencia de usuario muy intuitiva. El frontend está construido con Next.js, React y Tailwind CSS, e integra Radix UI para ofrecer una interfaz accesible, performante y responsive, enriquecida con microanimaciones fluidas gracias a Framer Motion. Internamente, la aplicación se apoya en una sólida arquitectura GraphQL, utilizando React Query para optimizar la obtención y el cacheo de datos, junto con Zustand para una gestión del estado global simple y eficiente. Además, incorpora funcionalidades en tiempo real mediante Socket.io y cuenta con internacionalización (i18n) completa para llegar a una audiencia diversa a nivel mundial. Este proyecto refleja mi capacidad para construir ecosistemas frontend sofisticados, de nivel empresarial, que priorizan tanto una excelente experiencia de desarrollo como un diseño premium centrado en el usuario.",
      },
      stickXpeditions: {
        title: "Stick Xpeditions",
        description:
          "Este proyecto es una landing page de marketing para Stick Xpeditions, que conecta clubes y equipos de hockey sobre césped de Bélgica y Argentina mediante giras internacionales, campus y programas de intercambio cultural. Su objetivo principal es la conversión de leads: transformar las consultas de clubes y equipos en paquetes de giras reservados a través de un flujo de contacto claro y mobile-first. El frontend está construido con Next.js (App Router), React y TypeScript, con estilos de Tailwind CSS v4 y componentes de shadcn/ui para lograr una interfaz pulida y accesible. El sitio incluye un sistema de i18n propio que soporta español, francés e inglés, adaptando el contenido a visitantes de distintas regiones sin librerías de traducción externas. Una galería de fotos hecha a medida con carrusel en modal (navegación por teclado, etiquetas por categoría) y un formulario de contacto serverless integrado con Resend —con lógica honeypot anti-spam— completan las funcionalidades de cara al usuario. Este proyecto demuestra mi capacidad para entregar un sitio de marketing multilingüe listo para producción, con especial atención a una UX orientada a la conversión y a una arquitectura frontend liviana y cuidadosa con las dependencias.",
      },
      aurum: {
        title: "Aurum",
        description:
          "Aurum es un SaaS de gestión patrimonial con un sitio de marketing en español y un dashboard con autenticación, creado para presentar un producto financiero pulido y rico en animaciones. La landing page combina un hero 3D fijado y controlado por el scroll (react-three-fiber/drei, GSAP, scroll suave con Lenis) con una transformación de partículas en forma de signo de dólar, junto con secciones de integraciones, seguridad y precios. El dashboard muestra el seguimiento del patrimonio neto, gráficos de ingresos y gastos (Recharts), tarjetas de activos y estadísticas rápidas, además de un widget de chat AI Advisor (actualmente simulado, preparado para conectarse a un LLM real). Está construido con Next.js 16 App Router, React 19 y TypeScript, con estilos de Tailwind CSS v4 y shadcn/ui (estilo new-york) sobre design tokens en variables CSS/oklch con modo oscuro. El enrutamiento por idioma (`app/[locale]/`) funciona con next-intl para soportar español e inglés. Este proyecto demuestra mi capacidad para combinar un trabajo frontend de alto nivel en animación y 3D con una interfaz de dashboard cargada de datos, sobre una arquitectura liviana con datos simulados.",
      },
      trendify: {
        title: "Tienda e-commerce moderna Trendify",
        description:
          "Este proyecto es una plataforma e-commerce full stack completa que gestiona todo, desde la exhibición de productos hasta la entrega de pedidos. Incluye un carrito de compras totalmente funcional, integración de pagos segura y un sistema de gestión de inventario. La interfaz, construida con Next.js, React y Tailwind CSS, garantiza una experiencia moderna y responsive. En el backend, Node.js y WordPress como solución serverless ofrecen un rendimiento sólido, mientras que PostgreSQL asegura una persistencia de datos confiable. TypeScript aporta tipado estático tanto en el frontend como en el backend, mejorando la mantenibilidad y la escalabilidad.",
      },
      personalTrainer: {
        title: "Sitio web para entrenador personal",
        description:
          "Este proyecto es una landing page moderna y de alto rendimiento diseñada para que un entrenador personal muestre sus servicios, credenciales y metodología de entrenamiento. Construida con Next.js y React, la plataforma ofrece una experiencia fluida y responsive en todos los dispositivos. La interfaz cuenta con animaciones de scroll elegantes y dinámicas creadas con Framer Motion, mientras que Tailwind CSS aporta un sistema de diseño limpio y altamente escalable. La aplicación prioriza la accesibilidad y los tiempos de carga rápidos, y conecta a los potenciales clientes mediante una integración directa con WhatsApp. TypeScript se utiliza en todo el código para garantizar un tipado robusto y una buena mantenibilidad.",
      },
      tattooStudio: {
        title: "Landing page para estudio de tatuajes",
        description:
          "El Tattoo Booking System es una aplicación web full stack para gestionar citas en estudios de tatuajes. Permite a los clientes registrarse y administrar sus citas de forma autónoma. El proyecto está construido con React.js en el frontend y un backend con Node.js, Express y TypeScript, conectado a una base de datos PostgreSQL. Este sistema demuestra mi capacidad para desarrollar una arquitectura de software completa y eficiente.",
      },
      cryptoMate: {
        title: "Sitio web Crypto Mate",
        description:
          "CryptoMate es una landing page moderna y responsive para un meme token de Solana impulsado por su comunidad. Construida con Next.js (App Router) y TypeScript, cuenta con componentes accesibles de Radix UI, modo oscuro y gráficos interactivos de tokenomics. El diseño prioriza la participación del usuario y la claridad, destacando las características únicas del token y su enfoque comunitario.",
      },
      ecommerce: {
        title: "Plataforma de e-commerce",
        description:
          "Esta es una plataforma e-commerce full stack completa que gestiona todo, desde la exhibición de productos hasta la entrega de pedidos. Construida con tecnologías modernas como Next.js y Node.js, incluye un carrito de compras totalmente funcional, integración de pagos segura y un potente sistema de gestión de inventario. La interfaz está desarrollada con React y Tailwind CSS para ser elegante y responsive, garantizando una experiencia fluida tanto para clientes como para administradores.",
      },
      loopstudios: {
        title: "Sitio web Loopstudios",
        description:
          "Landing page de Loopstudios: una landing page moderna y responsive creada para un desafío de Frontend Mentor. Construida con HTML5, CSS3, Flexbox y Grid, demuestra sólidas habilidades de desarrollo frontend y diseño responsive, con imágenes adaptativas, animaciones suaves y un sistema de diseño consistente para una experiencia de usuario óptima.",
      },
      roomHomepage: {
        title: "Room Homepage",
        description:
          "Desarrollo frontend completo de una página de producto para e-commerce. Este proyecto pone el foco en un diseño pixel-perfect y en la adaptabilidad a múltiples dispositivos. Utilicé HTML y CSS para la estructura y los estilos (con un enfoque mobile-first), junto con JavaScript vanilla para implementar el carrusel de imágenes del producto y gestionar las interacciones principales de la interfaz.",
      },
      nftCard: {
        title: "Tarjeta NFT 3D responsive",
        description:
          "Esta es una tarjeta de vista previa de NFT responsive, construida con HTML, CSS y JavaScript como parte de un desafío de aprendizaje frontend. Presenta un diseño limpio y moderno que muestra un NFT con efectos hover y 3D, y adaptación a dispositivos móviles.",
      },
      incidentManagement: {
        title: "Aplicación de gestión de incidencias",
        description:
          "Este repositorio contiene una aplicación web moderna y completa para gestionar y resolver incidencias. Creada por un equipo de desarrolladores para optimizar el flujo de trabajo de soporte, esta herramienta permite a los usuarios reportar problemas y a los agentes de soporte gestionarlos, asignarlos y darles seguimiento de forma eficiente.",
      },
      clipboard: {
        title: "Landing page Clipboard",
        description:
          "Landing page moderna y responsive que destaca por su estética limpia y una UX simple, ideal como demo o plantilla. Construida con HTML5 y CSS3, cuenta con un diseño mobile-first, layout con Flexbox e imágenes adaptativas para una visualización óptima en todos los dispositivos.",
      },
      insure: {
        title: "Landing page Insure",
        description:
          "Esta es una landing page responsive para una compañía de seguros, creada como desafío de Frontend Mentor. El proyecto demuestra prácticas modernas de desarrollo web: diseño responsive mobile-first, HTML5 semántico, CSS Custom Properties, layout con Flexbox, diseño profesional, navegación completa y secciones de características destacadas.",
      },
    },
  },
  fr: {
    title: "Mes projets",
    subtitle:
      "Une sélection de projets qui illustrent mes compétences et mon expérience en développement web et en conception d'interfaces.",
    viewProject: "Voir le projet",
    viewCode: "Code",
    items: {
      stickTransfer: {
        title: "Stick Transfer",
        description:
          "Ce projet est une plateforme professionnelle de recrutement et de networking conçue pour mettre en relation clubs sportifs, entraîneurs et coachs avec des opportunités d'emploi dans le monde entier. Elle sert de point de rencontre dédié au secteur du sport, permettant aux clubs de repérer les meilleurs talents et aux professionnels de faire progresser leur carrière grâce à une expérience utilisateur très intuitive. Le frontend est construit avec Next.js, React et Tailwind CSS, et intègre Radix UI pour offrir une interface accessible, performante et responsive, enrichie de micro-animations fluides avec Framer Motion. En coulisses, l'application s'appuie sur une architecture GraphQL robuste, utilisant React Query pour optimiser la récupération et la mise en cache des données, associé à Zustand pour une gestion d'état global simple et efficace. Elle intègre également des fonctionnalités temps réel via Socket.io et une internationalisation (i18n) complète pour s'adresser à un public international et diversifié. Ce projet met en avant ma capacité à construire des écosystèmes frontend sophistiqués, de niveau entreprise, qui privilégient à la fois une excellente expérience développeur et un design premium centré sur l'utilisateur.",
      },
      stickXpeditions: {
        title: "Stick Xpeditions",
        description:
          "Ce projet est une landing page marketing pour Stick Xpeditions, qui relie clubs et équipes de hockey sur gazon de Belgique et d'Argentine à travers des tournées internationales, des stages et des programmes d'échange culturel. Son objectif principal est la conversion de prospects : transformer les demandes des clubs et des équipes en séjours réservés grâce à un parcours de contact clair et mobile-first. Le frontend est construit avec Next.js (App Router), React et TypeScript, stylisé avec Tailwind CSS v4 et des composants shadcn/ui pour une interface soignée et accessible. Le site intègre un système i18n sur mesure prenant en charge l'espagnol, le français et l'anglais, permettant d'adapter le contenu aux visiteurs de différentes régions sans bibliothèque de traduction externe. Une galerie photo développée sur mesure avec carrousel en modal (navigation au clavier, badges de catégorie) et un formulaire de contact serverless intégré à Resend — avec une logique anti-spam de type honeypot — complètent les fonctionnalités côté utilisateur. Ce projet illustre ma capacité à livrer un site marketing multilingue prêt pour la production, avec une attention particulière portée à une UX orientée conversion et à une architecture frontend légère et sobre en dépendances.",
      },
      aurum: {
        title: "Aurum",
        description:
          "Aurum est un SaaS de gestion de patrimoine doté d'un site marketing en espagnol et d'un tableau de bord authentifié, conçu pour présenter un produit financier soigné et riche en animations. La landing page associe un hero 3D épinglé et piloté par le défilement (react-three-fiber/drei, GSAP, défilement fluide Lenis) à une transformation de particules en forme de symbole dollar, accompagnée de sections intégrations, sécurité et tarifs. Le tableau de bord affiche le suivi du patrimoine net, des graphiques de revenus et de dépenses (Recharts), des cartes d'actifs et des statistiques rapides, ainsi qu'un widget de chat AI Advisor (actuellement simulé, structuré pour être remplacé par un vrai LLM). Il est construit avec Next.js 16 App Router, React 19 et TypeScript, stylisé avec Tailwind CSS v4 et shadcn/ui (style new-york) sur des design tokens en variables CSS/oklch avec mode sombre. Le routage par langue (`app/[locale]/`) repose sur next-intl pour la prise en charge de l'espagnol et de l'anglais. Ce projet démontre ma capacité à allier un travail frontend exigeant en animation et en 3D à une interface de tableau de bord riche en données, sur une architecture légère à données simulées.",
      },
      trendify: {
        title: "Boutique e-commerce moderne Trendify",
        description:
          "Ce projet est une plateforme e-commerce full stack complète qui gère tout, de la présentation des produits jusqu'à l'exécution des commandes. Elle comprend un panier entièrement fonctionnel, une intégration de paiement sécurisée et un système de gestion des stocks. L'interface, construite avec Next.js, React et Tailwind CSS, garantit une expérience moderne et responsive. Côté backend, Node.js et WordPress en mode serverless offrent des performances solides, tandis que PostgreSQL assure une persistance des données fiable. TypeScript apporte un typage statique sur le frontend comme sur le backend, améliorant la maintenabilité et l'évolutivité.",
      },
      personalTrainer: {
        title: "Site web pour coach sportif",
        description:
          "Ce projet est une landing page moderne et performante conçue pour permettre à un coach sportif de présenter ses services, ses qualifications et sa méthode d'entraînement. Construite avec Next.js et React, la plateforme offre une expérience fluide et responsive sur tous les appareils. L'interface propose des animations de défilement élégantes et dynamiques réalisées avec Framer Motion, tandis que Tailwind CSS fournit un système de design épuré et hautement évolutif. L'application met l'accent sur l'accessibilité et des temps de chargement rapides, et met directement en relation les clients potentiels grâce à une intégration WhatsApp. TypeScript est utilisé dans tout le code pour garantir un typage robuste et une bonne maintenabilité.",
      },
      tattooStudio: {
        title: "Landing page pour studio de tatouage",
        description:
          "Le Tattoo Booking System est une application web full stack de gestion des rendez-vous pour studios de tatouage. Il permet aux clients de s'inscrire et de gérer leurs rendez-vous en toute autonomie. Le projet est construit avec React.js côté frontend et un backend en Node.js, Express et TypeScript, connecté à une base de données PostgreSQL. Ce système démontre ma capacité à concevoir une architecture logicielle complète et efficace.",
      },
      cryptoMate: {
        title: "Site web Crypto Mate",
        description:
          "CryptoMate est une landing page moderne et responsive pour un meme token Solana porté par sa communauté. Construite avec Next.js (App Router) et TypeScript, elle propose des composants Radix UI accessibles, un mode sombre et des graphiques de tokenomics interactifs. Le design met l'accent sur l'engagement des utilisateurs et la clarté, en valorisant les caractéristiques uniques du token et son orientation communautaire.",
      },
      ecommerce: {
        title: "Plateforme e-commerce",
        description:
          "Il s'agit d'une plateforme e-commerce full stack complète qui gère tout, de la présentation des produits jusqu'à l'exécution des commandes. Construite avec des technologies modernes comme Next.js et Node.js, elle comprend un panier entièrement fonctionnel, une intégration de paiement sécurisée et un puissant système de gestion des stocks. L'interface est réalisée avec React et Tailwind CSS pour être à la fois élégante et responsive, garantissant une expérience fluide aux clients comme aux administrateurs.",
      },
      loopstudios: {
        title: "Site web Loopstudios",
        description:
          "Landing page Loopstudios : une landing page moderne et responsive réalisée pour un défi Frontend Mentor. Construite avec HTML5, CSS3, Flexbox et Grid, elle met en valeur de solides compétences en développement frontend et en responsive design, avec des images adaptatives, des animations fluides et un système de design cohérent pour une expérience utilisateur optimale.",
      },
      roomHomepage: {
        title: "Room Homepage",
        description:
          "Développement frontend complet d'une page produit e-commerce. Ce projet met l'accent sur un design pixel-perfect et sur l'adaptabilité à de multiples appareils. J'ai utilisé HTML et CSS pour la structure et les styles (avec une approche mobile-first), ainsi que du JavaScript vanilla pour implémenter le carrousel d'images du produit et gérer les principales interactions de l'interface.",
      },
      nftCard: {
        title: "Carte NFT 3D responsive",
        description:
          "Il s'agit d'une carte d'aperçu NFT responsive, construite avec HTML, CSS et JavaScript dans le cadre d'un défi d'apprentissage frontend. Elle présente un design épuré et moderne mettant en valeur un NFT avec des effets au survol et en 3D, ainsi qu'une adaptation aux mobiles.",
      },
      incidentManagement: {
        title: "Application de gestion des incidents",
        description:
          "Ce dépôt contient une application web moderne et complète pour gérer et résoudre des incidents. Créé par une équipe de développeurs pour optimiser le flux de travail du support, cet outil permet aux utilisateurs de signaler des problèmes et aux agents de support de les gérer, les assigner et les suivre efficacement.",
      },
      clipboard: {
        title: "Landing page Clipboard",
        description:
          "Landing page moderne et responsive qui se distingue par des visuels épurés et une UX simple, idéale comme démo ou modèle. Construite avec HTML5 et CSS3, elle propose un design mobile-first, une mise en page Flexbox et des images adaptatives pour un affichage optimal sur tous les appareils.",
      },
      insure: {
        title: "Landing page Insure",
        description:
          "Il s'agit d'une landing page responsive pour une compagnie d'assurance, réalisée dans le cadre d'un défi Frontend Mentor. Le projet illustre des pratiques modernes de développement web : responsive design mobile-first, HTML5 sémantique, CSS Custom Properties, mise en page Flexbox, design professionnel, navigation complète et mise en avant des fonctionnalités.",
      },
    },
  },
};
