"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/language-context";
import { LOCALES, LOCALE_LABELS, isLocale } from "@/lib/i18n";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLanguage();

  const handleValueChange = (value: string) => {
    if (isLocale(value)) setLocale(value);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="cursor-pointer gap-1.5 text-foreground"
          aria-label={`${t.header.language}: ${LOCALE_LABELS[locale]}`}
        >
          <Languages className="h-5 w-5" aria-hidden="true" />
          <span className="text-sm font-medium uppercase">{locale}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={locale} onValueChange={handleValueChange}>
          {LOCALES.map((code) => (
            <DropdownMenuRadioItem key={code} value={code} lang={code} className="cursor-pointer">
              {LOCALE_LABELS[code]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
