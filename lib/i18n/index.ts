import type { Locale, Translations } from "./types";
import { about } from "./dictionaries/about";
import { contact } from "./dictionaries/contact";
import { footer } from "./dictionaries/footer";
import { header } from "./dictionaries/header";
import { hero } from "./dictionaries/hero";
import { projects } from "./dictionaries/projects";
import { skills } from "./dictionaries/skills";

/**
 * Section dictionaries. Each entry is a `Translations<T>` imported from
 * `./dictionaries/<section>.ts`, where the `en` object defines the shape `T`.
 */
const sections = { header, hero, about, skills, projects, contact, footer } satisfies Record<string, Translations<unknown>>;

type Sections = typeof sections;

export type Dictionary = {
  readonly [K in keyof Sections]: Sections[K][Locale];
};

export function getDictionary(locale: Locale): Dictionary {
  const entries = Object.entries(sections).map(([section, translations]) => [
    section,
    (translations as Translations<unknown>)[locale],
  ]);
  return Object.fromEntries(entries) as Dictionary;
}

export * from "./types";
