"use client";

import { ProjectCard } from "@/components/ui/card";
import { motion } from "motion/react";

export function Projects() {
  const projects = [
    {
      title: "Sick Transfer",
      description:
        "This project is a professional recruitment and networking platform designed to seamlessly connect sports clubs, trainers, and coaches with global job opportunities. It serves as a dedicated hub within the sports industry, empowering clubs to discover top-tier talent and professionals to advance their careers through a highly intuitive user experience. The frontend is architected with Next.js, React, and Tailwind CSS, integrating Radix UI to deliver an accessible, performant, and responsive interface enriched by fluid micro-animations using Framer Motion. Under the hood, the application leverages a robust GraphQL architecture, utilizing React Query for optimized data fetching and caching, paired with Zustand for streamlined global state management. Furthermore, it incorporates real-time capabilities via Socket.io and features comprehensive internationalization (i18n) to cater to a diverse, worldwide audience. This project highlights my proficiency in building sophisticated, enterprise-grade frontend ecosystems that prioritize both exceptional developer experience and premium, user-centric design.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/www.sticktransfer.com_.png",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "pnpm",
        "GraphQL",
        "React Query",
        "Zustand",
        "i18n",
        "Tailwind",
        "Radix UI",
        "Framer Motion",
        "i18n/Next-intl",
        "Socket.io",
      ],
      liveUrl: "https://sticktransfer.com/",
      githubUrl: "https://github.com/Fpaganoni/stick-transfer",
    },
    {
      title: "Stick Xpeditions",
      description:
        "This project is a marketing landing page for Stick Xpeditions, connecting field hockey clubs and teams across Belgium and Argentina through international tours, camps, and cultural exchange programs. Its core objective is lead conversion — turning club and team inquiries into booked tour packages through a clear, mobile-first contact flow. The frontend is built with Next.js (App Router), React, and TypeScript, styled with Tailwind CSS v4 and shadcn/ui components for a polished, accessible interface. The site ships a custom-built i18n system supporting Spanish, French, and English, letting content adapt to visitors across regions without external translation libraries. A hand-built photo gallery with a modal carousel (keyboard navigation, category badges) and a serverless contact form integration via Resend — complete with spam-guard honeypot logic — round out the user-facing features. This project showcases my ability to deliver a production-ready, multi-language marketing site with tight attention to conversion-focused UX and lean, dependency-conscious frontend architecture.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/www.stickxpeditions.com_.png",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "pnpm",
        "Tailwind CSS",
        "shadcn/ui",
        "i18n",
        "Vercel",
        "Resend",
      ],
      liveUrl: "https://www.stickxpeditions.com/",
      githubUrl: "https://github.com/Fpaganoni/Stick-Xpeditions",
    },
    {
      title: "Aurum",
      description:
        "Aurum is a wealth management SaaS with a Spanish-language marketing site and authenticated dashboard, built to showcase a polished, animation-rich financial product. The landing page combines a pinned, scroll-scrubbed 3D hero (react-three-fiber/drei, GSAP, Lenis smooth scroll) with a dollar-sign particle morph, alongside integration, security, and pricing sections. The dashboard renders net worth tracking, income/expense charts (Recharts), asset cards, and quick stats, plus an AI Advisor chat widget (currently mocked, structured for a real LLM swap). Built with Next.js 16 App Router, React 19, and TypeScript, styled with Tailwind CSS v4 and shadcn/ui (new-york style) on CSS-variable/oklch design tokens with dark mode. Locale-aware routing (`app/[locale]/`) is powered by next-intl for Spanish/English support. This project demonstrates my ability to blend high-craft frontend motion/3D work with a data-dense dashboard UI on a lean, mocked-data architecture.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/finance-ai-app-steel.vercel.app_en.png",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "pnpm",
        "Tailwind CSS",
        "shadcn/ui",
        "next-intl",
        "React Three Fiber",
        "GSAP",
        "Recharts",
        "Vercel",
      ],
      liveUrl: "https://finance-ai-app-steel.vercel.app/en",
      githubUrl: "https://github.com/Fpaganoni/Finance-AI-app",
    },
    {
      title: "Modern E-commerce Trendify Store",
      description:
        "This project is a comprehensive full-stack e-commerce platform that handles everything from product display to order fulfillment. It features a fully functional shopping cart, secure payment integration, and an inventory management system. The user interface, built with Next.js, React and Tailwind CSS, ensures a modern and responsive experience. On the backend, Node.js and WordPress as a serverless, provide robust performance, while PostgreSQL ensures reliable data persistence. TypeScript adds static type safety across both the frontend and backend, improving maintainability and scalability.",
      image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/modern-e-commerce.jpg",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "pnpm",
        "Node.js",
        "Tailwind",
        "WordPress",
        "React Context",
        "Radix UI",
      ],
      liveUrl: "https://tendify-two.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/tendify",
    },
    {
      title: "Personal Trainer Website",
      description:
        "This project is a modern, high-performance landing page designed for a personal trainer to showcase their services, credentials, and coaching methodology. Built with Next.js and React, the platform offers a seamless and responsive user experience across all devices. The interface features sleek, dynamic scroll animations powered by Framer Motion, while Tailwind CSS provides a clean and highly scalable design system. The application emphasizes accessibility and fast load times, seamlessly connecting potential clients through direct WhatsApp integration. TypeScript is utilized throughout the codebase to ensure robust type safety and maintainability.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/personal-trainer-web-ruddy.vercel.app_.png",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "NPM",
      ],
      liveUrl: "https://personal-trainer-web-ruddy.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/Personal-Trainer-web",
    },
    {
      title: "Tattoo Studio Landing Page",
      description:
        "The Tattoo Booking System is a full-stack web application for managing appointments in tattoo studios. It allows clients to register and autonomously manage their appointments. The project is built with React.js on the frontend, and a backend with Node.js, Express, and TypeScript, connected to a PostgreSQL database. This system demonstrates my ability to develop a complete and efficient software architecture.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/tattoo-website-six.vercel.app_.png",
      technologies: [
        "React",
        "Axios",
        "Vite",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "TypeORM",
      ],
      liveUrl: "https://tattoo-website-six.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/Tattoo-website",
    },
    {
      title: "Crypto Mate Website",
      description:
        "CryptoMate is a modern, responsive landing page for a community-driven Solana meme token. Built with Next.js (app router) and TypeScript, it features accessible Radix UI components, dark-mode, and interactive tokenomics charts. The design emphasizes user engagement and clarity, showcasing the token's unique features and community focus.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/cryptomateweb.vercel.app_.png",
      technologies: [
        "HTML5",
        "CSS3",
        "React",
        "Next.js",
        "Responsive Design",
        "Mobile-first",
        "TypeScript",
        "Radix UI",
        "Chart.js",
      ],
      liveUrl: "https://cryptomateweb.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/crypto-mate",
    },
    {
      title: "E-commerce Platform",
      description:
        "This is a comprehensive full-stack e-commerce platform that handles everything from product display to order fulfillment. Built with modern technologies like Next.js and Node.js, it includes a fully functional shopping cart, secure payment integration, and a powerful inventory management system. The user interface is crafted with React and Tailwind CSS to be both elegant and responsive, ensuring a smooth experience for both customers and administrators.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/e-commerce-xi-ten-67.vercel.app_home.png",
      technologies: [
        "TypeScript",
        "React",
        "Next.js",
        "Express.js",
        "PostgreSQL",
        "Node.js",
        "Tailwind",
      ],
      liveUrl: "https://e-commerce-xi-ten-67.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/E-commerce",
    },
    {
      title: "Loopstudios Website",
      description:
        "Loopstudios Landing Page — A modern and responsive landing page created for a Frontend Mentor challenge. Built with HTML5, CSS3, Flexbox, and Grid, it showcases strong front-end development and responsive design skills, featuring adaptive images, smooth animations, and a consistent design system for optimal user experience.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Loopstudios-website_.png",
      technologies: [
        "HTML5",
        "CSS3",
        "Flexbox",
        "Grid",
        "Responsive Design",
        "Mobile-first",
      ],
      liveUrl: "https://fpaganoni.github.io/Loopstudios-website/",
      githubUrl: "https://github.com/Fpaganoni/Loopstudios-website",
    },
    {
      title: "Room Homepage",
      description:
        "Full frontend development of an e-commerce product page. This project emphasizes pixel-perfect design and adaptability across multiple devices. I utilized HTML and CSS for structure and styling (adopting a mobile-first approach), along with vanilla JavaScript to implement the product image carousel and manage core UI interactions.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/room-homepage-five-alpha.vercel.app_.png",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://room-homepage-five-alpha.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/Room-homepage",
    },
    {
      title: "NFT Responsive Card 3D",
      description:
        "This is a responsive NFT preview card built using HTML, CSS and JavaScript as part of a frontend learning challenge. It features a clean, modern design showcasing an NFT with hover and 3D effects, mobile responsiveness ",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/nft-responsive-card.vercel.app_.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://nft-responsive-card.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/NFT-responsive-card",
    },
    {
      title: "Incident Management Application",
      description:
        "Incident Management Application This repository contains a modern and comprehensive web application for managing and resolving incidents. Created by a team of developers to optimize the support workflow, this tool allows users to report problems and enables support agents to efficiently manage, assign, and track them.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/solvex-front-iota.vercel.app_.png",
      technologies: [
        "React",
        "Tailwind CSS",
        "Next.js",
        "TypeScript",
        "TanStack Query",
      ],
      liveUrl: "https://solvex-front-iota.vercel.app/",
      githubUrl: "https://github.com/Fpaganoni/solvex-front/tree/main",
    },
    {
      title: "Clipboard Landing Page",
      description:
        "Modern landing page responsive that highlights clean visuals and a simple UX—perfect demo or template. Built with HTML5 and CSS3, it features a mobile-first design, Flexbox layout, and adaptive images for optimal viewing across devices.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Clipboard-landing-page-master_.png",
      technologies: [
        "HTML5",
        "CSS3",
        "Responsive Design",
        "Flexbox",
        "Mobile-first",
      ],
      liveUrl: "https://fpaganoni.github.io/Clipboard-landing-page-master/",
      githubUrl: "https://github.com/Fpaganoni/Clipboard-landing-page-master",
    },
    {
      title: "Insure Landing Page",
      description:
        "This is a responsive insurance company landing page built as a Frontend Mentor challenge. The project demonstrates modern web development practices with Mobile-first Responsive Design, Semantic HTML5, CSS Custom Properties, Flexbox Layout, Professional Design, Complete Navigation, Feature Highlights.",
      image:
        "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Insure-landing-page_.png",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive Design",
        "Flexbox",
        "Mobile-first",
      ],
      liveUrl: "https://fpaganoni.github.io/Insure-landing-page/",
      githubUrl: "https://github.com/Fpaganoni/Insure-landing-page",
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, transform: "translateY(-50px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that demonstrate my skills and experience in
            web development and interface design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
