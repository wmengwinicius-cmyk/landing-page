"use client";

import { ArrowRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/provider";
import { site } from "@/lib/site";

export function FinalCta() {
  const { t } = useI18n();

  return (
    <section id="cta" className="relative overflow-hidden px-5 py-24 sm:px-8 md:py-28">
      <div className="cta-radial pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-[2.1rem] leading-[1.1] font-bold text-[#f5efe4] text-balance sm:text-5xl md:text-[3.75rem]">
          {t.finalCta.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-sand text-pretty sm:text-xl">
          {t.finalCta.subtitle}
        </p>

        <div className="mt-10">
          <Button
            render={
              <a href={site.assessmentUrl} target="_blank" rel="noreferrer" />
            }
            className="animate-glow h-auto rounded-2xl bg-gold-cta px-10 py-5 text-lg font-semibold text-[#1c1305] transition-transform hover:-translate-y-0.5 hover:opacity-100"
          >
            {t.finalCta.button}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>

        <p className="mt-7 inline-flex items-center justify-center gap-2 text-sm text-sand-dim sm:text-base">
          <Clock className="size-4" aria-hidden="true" />
          {t.hero.badge}
        </p>
      </div>
    </section>
  );
}
