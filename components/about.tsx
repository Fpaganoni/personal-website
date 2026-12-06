"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, Zap, Users } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "@/contexts/language-context";

export function About() {
  const { t } = useLanguage();
  const copy = t.about;

  const features = [
    { icon: Code, ...copy.features.fullStack },
    { icon: Palette, ...copy.features.design },
    { icon: Zap, ...copy.features.performance },
    { icon: Users, ...copy.features.collaboration },
  ];

  const delay = 0.2;

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, transform: "translateY(100px)" }}
          whileInView={{ opacity: 1, transform: "translateY(0)" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-16 "
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{copy.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {copy.intro}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeInOut" }}
          >
            <h3 className="text-2xl font-semibold mb-6">{copy.storyTitle}</h3>
            <div className="space-y-4 text-muted-foreground">
              {copy.story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card
                motionProps={{
                  initial: { opacity: 0, transform: "translateX(150px)" },
                  whileInView: { opacity: 1, transform: "translateX(0px)" },
                  transition: { duration: 0.5, delay: delay * index },
                }}
                key={index}
                className="text-center p-6 pt-4"
              >
                <CardContent className="pt-6">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
