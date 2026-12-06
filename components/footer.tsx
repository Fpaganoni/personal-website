"use client";

import { Mail, Heart } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { buildInquiryMailto } from "@/lib/contact";

export function Footer() {
  const { t } = useLanguage();
  const copy = t.footer;
  const nav = t.header.nav;

  const footerItems = [
    { href: "#home", label: nav.home },
    { href: "#about", label: nav.about },
    { href: "#projects", label: nav.projects },
    { href: "#skills", label: nav.skills },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.header.brand}</h3>
            <p className="text-muted-foreground mb-4">{copy.description}</p>
            <div className="flex gap-3">
              <a
                href="https://github.com/Fpaganoni"
                target="_blank"
                className="inline-flex items-center cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 p-1.5 rounded-md dark:bg-transparent hover:-translate-y-1 hover:-rotate-20 transition-transform duration-300"
              >
                <FaGithub className="size-5 text-background dark:text-foreground" />
              </a>
              <a
                className="inline-flex items-center cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 p-1.5 rounded-md dark:bg-transparent hover:-translate-y-1 hover:-rotate-20 transition-transform duration-300"
                href="https://www.linkedin.com/in/franco-paganoni-a100aa245/?locale=en_US"
                target="_blank"
              >
                <FaLinkedin className="size-5 text-background dark:text-foreground" />
              </a>
              <a
                className="inline-flex items-center cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 p-1.5 rounded-md dark:bg-transparent hover:-translate-y-1 hover:-rotate-20 transition-transform duration-300"
                href="https://www.instagram.com/francopaganonifullstack"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="size-5 text-background dark:text-foreground" />
              </a>
              <a
                href={buildInquiryMailto(t.hero.emailSubject, t.hero.emailBody)}
                aria-label={t.hero.sendEmail}
                className="inline-flex items-center cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90 p-1.5 rounded-md dark:bg-transparent hover:-translate-y-1 hover:-rotate-20 transition-transform duration-300"
              >
                <Mail className="size-5 text-background dark:text-foreground" />
              </a>
            </div>
          </div>

          <div className="space-y-2 text-muted-foreground">
            <h3 className="text-lg font-semibold mb-4">{copy.quickLinks}</h3>

            {/* "space-y-2 text-muted-foreground" */}
            <div className="flex flex-col gap-1">
              {footerItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-all hover:-translate-y-1 duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-muted-foreground">
            <h3 className="text-lg font-semibold mb-4">{copy.servicesTitle}</h3>
            <ul className="space-y-2 text-muted-foreground">
              {copy.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            {copy.madeWith}{" "}
            <Heart className="h-4 w-4 text-red-500" aria-hidden="true" />{" "}
            {copy.madeBy}
          </p>
        </div>
      </div>
    </footer>
  );
}
