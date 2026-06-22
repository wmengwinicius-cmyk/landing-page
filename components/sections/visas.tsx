"use client";

import { Lightbulb, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { useI18n } from "@/lib/i18n/provider";

export function Visas() {
  const { t } = useI18n();

  const visas = [
    { ...t.visas.eb1, Icon: Star },
    { ...t.visas.eb2, Icon: Lightbulb },
  ];

  return (
    <Section id="vistos">
      <SectionHeading title={t.visas.title} subtitle={t.visas.subtitle} />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {visas.map(({ code, name, description, bullets, Icon }) => (
          <Card
            key={code}
            className="gap-0 bg-white/[0.02] ring-gold/20 [--card-spacing:--spacing(10)]"
          >
            <div>
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold/10 text-gold-soft">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-2xl font-bold tracking-tight text-gold-bright">
                    {code}
                  </div>
                  <div className="font-serif text-xl text-cream">{name}</div>
                </div>
              </div>

              <p className="mt-7 text-base leading-relaxed text-sand-dim sm:text-lg">
                {description}
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-3 text-[0.95rem] text-[#cabda7]"
                  >
                    <span
                      className="size-[7px] shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
