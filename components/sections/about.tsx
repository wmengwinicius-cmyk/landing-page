"use client";

import { Globe, Target, TrendingUp, UserCheck, Users, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/sections/icon-badge";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n/provider";
import { statValues } from "@/lib/site";

const valueIcons = [Target, ShieldCheck, UserCheck];

export function About() {
  const { t } = useI18n();

  const stats = [
    { icon: Users, value: statValues.profiles, label: t.stats.profiles },
    {
      icon: TrendingUp,
      value: statValues.approval,
      label: t.stats.approvalLong,
      featured: true,
    },
    { icon: Globe, value: statValues.countries, label: t.stats.countries },
  ];

  return (
    <Section id="quem-somos">
      <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className={cn(
              "items-center gap-0 text-center [--card-spacing:--spacing(9)]",
              stat.featured
                ? "bg-white/[0.03] ring-gold/25"
                : "bg-white/[0.02] ring-gold/15",
            )}
          >
            <div className="flex flex-col items-center">
              <span className="mb-6 grid size-14 place-items-center rounded-2xl bg-gold/10 text-gold">
                <stat.icon className="size-6" aria-hidden="true" />
              </span>
              <div className="font-serif text-4xl font-bold text-gold-bright sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2.5 text-base text-sand-dim">{stat.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {t.about.values.map((value, index) => {
          const Icon = valueIcons[index];
          return (
            <div key={value.title} className="flex flex-col items-center text-center">
              <IconBadge className="mb-5">
                <Icon aria-hidden="true" />
              </IconBadge>
              <h3 className="font-serif text-xl font-bold text-cream sm:text-2xl">
                {value.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-sand-dim">
                {value.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
