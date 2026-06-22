"use client";

import { Award, BriefcaseBusiness, Check, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/sections/icon-badge";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { useI18n } from "@/lib/i18n/provider";

const icons = [BriefcaseBusiness, GraduationCap, Award];

export function Audience() {
  const { t } = useI18n();

  return (
    <Section>
      <SectionHeading title={t.audience.title} subtitle={t.audience.subtitle} />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.audience.cards.map((card, index) => {
          const Icon = icons[index];
          return (
            <Card
              key={card.title}
              className="items-center gap-0 bg-white/[0.02] text-center ring-gold/15 [--card-spacing:--spacing(9)]"
            >
              <div className="flex flex-col items-center">
                <IconBadge className="mb-7 size-16 rounded-2xl [&_svg]:size-7">
                  <Icon aria-hidden="true" />
                </IconBadge>
                <h3 className="font-serif text-xl font-bold text-cream sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-sand-dim">
                  {card.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <p className="inline-flex items-center gap-3 rounded-2xl border border-gold/15 bg-white/[0.02] px-7 py-4 text-center text-sm text-sand-bright sm:text-base">
          <Check className="size-5 shrink-0 text-gold" aria-hidden="true" />
          {t.audience.banner}
        </p>
      </div>
    </Section>
  );
}
