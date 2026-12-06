"use client";

import type React from "react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/contexts/language-context";
import { CONTACT_EMAIL, buildInquiryMailto } from "@/lib/contact";
import type { ContactStatus } from "@/lib/i18n/dictionaries/contact";

export function Contact() {
  const { t } = useLanguage();
  const copy = t.contact;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  // Store a status key (not text) so the message follows language changes.
  const [status, setStatus] = useState<ContactStatus | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        console.error("Error response:", response.statusText);
      }
    } catch (error) {
      setStatus("networkError");
      console.error("Error:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: copy.info.email,
      value: CONTACT_EMAIL,
      href: buildInquiryMailto(t.hero.emailSubject, t.hero.emailBody),
    },
    {
      icon: Phone,
      title: copy.info.phone,
      value: "(+39) 351-379-3387",
      href: "tel:+393513793387",
    },
    {
      icon: MapPin,
      title: copy.info.location,
      value: copy.info.locationValue,
      href: "https://maps.google.com/?q=Ans, Belgium",
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, transform: "translateY(50px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0)" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{copy.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <motion.h3
              initial={{ opacity: 0, transform: "translateX(-100px)" }}
              whileInView={{ opacity: 1, transform: "translateX(0)" }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="text-2xl font-semibold mb-6"
            >
              {copy.infoTitle}
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, transform: "translateX(-100px)" }}
              whileInView={{ opacity: 1, transform: "translateX(0)" }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="space-y-6"
            >
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{info.title}</h4>

                    <a
                      href={info.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, transform: "translateX(-100px)" }}
              whileInView={{ opacity: 1, transform: "translateX(0)" }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              className="mt-8"
            >
              <h4 className="font-medium mb-4">{copy.whyTitle}</h4>
              <ul className="space-y-2 text-muted-foreground">
                {copy.whyItems.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </motion.div>
          </div>

          <Card
            motionProps={{
              initial: {
                opacity: 0,
                transform: "translateX(150px) rotate(40deg)",
              },
              whileInView: {
                opacity: 1,
                transform: "translateX(0) rotate(0deg)",
              },
              transition: { duration: 0.5, delay: 0.2, ease: "easeOut" },
            }}
          >
            <CardHeader>
              <CardTitle>{copy.formTitle}</CardTitle>
              <CardDescription>{copy.formDescription}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <Label htmlFor="name">{copy.fields.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">{copy.fields.email}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="message">{copy.fields.message}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Button type="submit" className="w-full gap-2 cursor-pointer">
                  <Send className="h-4 w-4" />
                  {copy.submit}
                </Button>
                {status && (
                  <p className="text-center" role="status" aria-live="polite">
                    {copy.status[status]}
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
