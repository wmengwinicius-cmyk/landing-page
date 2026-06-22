"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { localeFlags } from "@/components/flags";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const CurrentFlag = localeFlags[locale];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={t.languageSwitcher.aria}
            className="h-9 gap-2 rounded-full border-gold/25 bg-white/[0.02] px-3 text-sand-bright hover:border-gold/45 hover:bg-white/[0.05] hover:text-cream"
          />
        }
      >
        <CurrentFlag />
        <span className="hidden text-sm font-medium sm:inline">
          {localeMeta[locale].label}
        </span>
        <ChevronDown className="size-3.5 opacity-70 transition-transform duration-200 group-aria-expanded/button:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-44 border border-gold/20 bg-popover/95 backdrop-blur"
      >
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(value) => setLocale(value as Locale)}
        >
          {locales.map((option) => {
            const Flag = localeFlags[option];
            return (
              <DropdownMenuRadioItem
                key={option}
                value={option}
                className="gap-2.5 py-2 text-sand-bright focus:bg-gold/10 focus:text-cream data-checked:text-cream"
              >
                <Flag />
                <span className="font-medium">{localeMeta[option].label}</span>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
