"use client";

import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Section } from "@/components/sections/section";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/provider";

export function Expert() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const initials = t.expert.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <Section id="especialista">
      <div className="rounded-3xl border border-gold/15 bg-white/[0.02] p-7 sm:p-10 md:p-14">
        <Quote
          className="size-10 fill-gold/40 text-gold/40 sm:size-12"
          aria-hidden="true"
        />

        <div className="mt-7 flex flex-col items-center gap-9 md:flex-row md:items-center md:gap-12">
          {/* Monogram avatar — replace with <Image> once a portrait is provided. */}
          <div className="relative size-40 shrink-0 sm:size-48">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/40 via-gold-deep/15 to-transparent" />
            <div className="absolute inset-[3px] grid place-items-center rounded-full bg-[#15110d] ring-1 ring-gold/20">
              <span className="text-gold-gradient font-serif text-5xl font-bold">
                {initials}
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 text-center md:text-left">
            <p className="font-sans text-xl leading-relaxed text-[#e6ddcd] italic sm:text-2xl">
              &ldquo;{t.expert.quote}&rdquo;
            </p>

            <div className="mt-7">
              <div className="font-serif text-2xl font-bold text-[#f3ecdd] sm:text-3xl">
                {t.expert.name}
              </div>
              <div className="mt-1 font-semibold text-gold-soft">
                {t.expert.role}
              </div>
              <div className="mt-1 text-sm text-sand-dim">
                {t.expert.location}
              </div>
            </div>

            <Collapsible open={open} onOpenChange={setOpen} className="mt-6">
              <CollapsibleTrigger className="inline-flex cursor-pointer items-center gap-2 font-medium text-gold-soft transition-colors hover:text-gold-bright focus-visible:outline-none">
                {open ? t.expert.readLess : t.expert.readMore}
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-200",
                    open && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="mt-5 border-t border-gold/15 pt-5 text-base leading-relaxed text-sand">
                  {t.expert.bio}
                </p>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </div>
    </Section>
  );
}
