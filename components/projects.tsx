"use client";

import { ProjectCard } from "@/components/ui/card";
import { motion } from "motion/react";
import { useLanguage } from "@/contexts/language-context";
import type { ProjectKey } from "@/lib/i18n/dictionaries/projects";

type ProjectData = {
  key: ProjectKey;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

// Language-independent project data. Titles and descriptions live in
// lib/i18n/dictionaries/projects.ts, keyed by `key`.
const PROJECTS: ProjectData[] = [
  {
    key: "stickTransfer",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/www.sticktransfer.com_.png",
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
    key: "stickXpeditions",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/www.stickxpeditions.com_.png",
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
    key: "aurum",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/finance-ai-app-steel.vercel.app_en.png",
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
    key: "trendify",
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
    key: "personalTrainer",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/personal-trainer-web-ruddy.vercel.app_.png",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "NPM"],
    liveUrl: "https://personal-trainer-web-ruddy.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/Personal-Trainer-web",
  },
  {
    key: "tattooStudio",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/tattoo-website-six.vercel.app_.png",
    technologies: ["React", "Axios", "Vite", "Node.js", "Express.js", "PostgreSQL", "TypeORM"],
    liveUrl: "https://tattoo-website-six.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/Tattoo-website",
  },
  {
    key: "cryptoMate",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/cryptomateweb.vercel.app_.png",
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
    key: "ecommerce",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/e-commerce-xi-ten-67.vercel.app_home.png",
    technologies: ["TypeScript", "React", "Next.js", "Express.js", "PostgreSQL", "Node.js", "Tailwind"],
    liveUrl: "https://e-commerce-xi-ten-67.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/E-commerce",
  },
  {
    key: "loopstudios",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Loopstudios-website_.png",
    technologies: ["HTML5", "CSS3", "Flexbox", "Grid", "Responsive Design", "Mobile-first"],
    liveUrl: "https://fpaganoni.github.io/Loopstudios-website/",
    githubUrl: "https://github.com/Fpaganoni/Loopstudios-website",
  },
  {
    key: "roomHomepage",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/room-homepage-five-alpha.vercel.app_.png",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://room-homepage-five-alpha.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/Room-homepage",
  },
  {
    key: "nftCard",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/nft-responsive-card.vercel.app_.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://nft-responsive-card.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/NFT-responsive-card",
  },
  {
    key: "incidentManagement",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/solvex-front-iota.vercel.app_.png",
    technologies: ["React", "Tailwind CSS", "Next.js", "TypeScript", "TanStack Query"],
    liveUrl: "https://solvex-front-iota.vercel.app/",
    githubUrl: "https://github.com/Fpaganoni/solvex-front/tree/main",
  },
  {
    key: "clipboard",
    image:
      "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Clipboard-landing-page-master_.png",
    technologies: ["HTML5", "CSS3", "Responsive Design", "Flexbox", "Mobile-first"],
    liveUrl: "https://fpaganoni.github.io/Clipboard-landing-page-master/",
    githubUrl: "https://github.com/Fpaganoni/Clipboard-landing-page-master",
  },
  {
    key: "insure",
    image: "https://ik.imagekit.io/p2ho5d9bi/Portfolio/fpaganoni.github.io_Insure-landing-page_.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Flexbox", "Mobile-first"],
    liveUrl: "https://fpaganoni.github.io/Insure-landing-page/",
    githubUrl: "https://github.com/Fpaganoni/Insure-landing-page",
  },
];

export function Projects() {
  const { t } = useLanguage();
  const copy = t.projects;
  const cardLabels = { live: copy.viewProject, code: copy.viewCode };

  const projects = PROJECTS.map((project) => ({
    ...project,
    ...copy.items[project.key],
  }));

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, transform: "translateY(-50px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0px)" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{copy.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.key}
              project={project}
              index={index}
              labels={cardLabels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
