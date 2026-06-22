"use client";

import { FileCheck2, Info, Scale } from "lucide-react";
import { Section } from "@/components/sections/section";
import { useI18n } from "@/lib/i18n/provider";

export function Transparency() {
  const { t } = useI18n();

  return (
    <Section width="narrow" className="text-center">
      <div className="flex flex-col items-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-gold/[0.09] text-gold ring-1 ring-gold/10">
          <Scale className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-7 font-serif text-[1.9rem] font-bold text-cream text-balance sm:text-4xl md:text-5xl">
          {t.transparency.title}
        </h2>
      </div>

      <div className="mx-auto mt-11 flex max-w-3xl flex-col gap-5 text-left">
        <div className="flex items-start gap-4 rounded-2xl border border-gold/15 bg-white/[0.02] px-6 py-5">
          <Info className="mt-0.5 size-6 shrink-0 text-gold" aria-hidden="true" />
          <p className="text-base leading-relaxed text-[#cabda7] sm:text-lg">
            {t.transparency.point1.prefix}
            <strong className="font-semibold text-cream">
              {t.transparency.point1.strong}
            </strong>
            {t.transparency.point1.suffix}
          </p>
        </div>
        <div className="flex items-start gap-4 rounded-2xl border border-gold/15 bg-white/[0.02] px-6 py-5">
          <FileCheck2
            className="mt-0.5 size-6 shrink-0 text-gold"
            aria-hidden="true"
          />
          <p className="text-base leading-relaxed text-[#cabda7] sm:text-lg">
            {t.transparency.point2}
          </p>
        </div>
      </div>

      <p className="mx-auto mt-9 max-w-2xl text-sm text-sand-faint sm:text-base">
        {t.transparency.note}
      </p>
    </Section>
  );
}
