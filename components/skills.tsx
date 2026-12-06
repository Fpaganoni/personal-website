"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { motion } from "motion/react";

import { SkillBar } from "./ui/skills-bar";
import { useLanguage } from "@/contexts/language-context";

export function Skills() {
  const { t } = useLanguage();
  const copy = t.skills;

  const skillCategories = [
    {
      title: copy.categories.frontend,
      skills: [
        { name: "React/Next.js", level: 80 },
        { name: "TypeScript", level: 75 },
        { name: "Tailwind CSS", level: 85 },
        { name: "JavaScript", level: 80 },
      ],
    },
    {
      title: copy.categories.backend,
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express", level: 75 },
        { name: "PostgreSQL", level: 75 },
        { name: "MongoDB", level: 75 },
      ],
    },
    {
      title: copy.categories.tools,
      skills: [
        { name: "Git/GitHub", level: 90 },
        { name: "Figma", level: 65 },
        { name: copy.ai, level: 80 },
        { name: "Vercel/Render", level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 bg-muted/50">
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

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-center">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                    delay={skillIndex * 0.1}
                  />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
