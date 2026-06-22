"use client";

import { ArrowRight, Clock, Globe, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n/provider";
import { statValues } from "@/lib/site";

export function Hero() {
  const { t } = useI18n();

  const stats = [
    { icon: Users, value: statValues.profiles, label: t.stats.profiles },
    { icon: TrendingUp, value: statValues.approval, label: t.stats.approvalShort },
    { icon: Globe, value: statValues.countries, label: t.stats.countries },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-[780px] flex-col items-center justify-center overflow-hidden px-5 pt-32 pb-20 text-center sm:px-8 sm:pt-40"
    >
      <div className="hero-radial pointer-events-none absolute inset-0 -z-10" />

      <div className="animate-fade-up mx-auto w-full max-w-4xl">
        <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-5 py-2.5 text-sm text-gold-bright">
          <Clock className="size-4" aria-hidden="true" />
          {t.hero.badge}
        </div>

        <h1 className="font-serif text-[2.6rem] leading-[1.05] font-bold tracking-tight text-cream text-balance sm:text-6xl md:text-7xl lg:text-[5rem]">
          {t.hero.titleLead}{" "}
          <span className="text-gold-gradient">{t.hero.brand}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-serif text-xl text-[#c4b69e] text-pretty sm:text-2xl md:text-3xl">
          {t.hero.subtitle}
        </p>

        <p className="mx-auto mt-4 max-w-xl text-lg text-sand text-pretty sm:text-xl">
          {t.hero.qualifyLead}
          <span className="font-medium text-gold-soft">{t.visas.eb1.code}</span>
          {t.hero.qualifyOr}
          <span className="font-medium text-gold-soft">{t.visas.eb2.code}</span>
          {t.hero.qualifyTrail}
        </p>

        <ul className="mx-auto mt-12 flex flex-wrap justify-center gap-4">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-gold/15 bg-white/[0.02] px-6 py-4"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-gold/10 text-gold">
                <stat.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="text-left">
                <span className="block text-2xl font-semibold text-cream">
                  {stat.value}
                </span>
                <span className="block text-sm text-sand-dim">{stat.label}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Button
            render={<a href="#cta" />}
            className="animate-glow h-auto rounded-2xl bg-gold-cta px-9 py-5 text-lg font-semibold text-[#1c1305] transition-transform hover:-translate-y-0.5 hover:opacity-100"
          >
            {t.hero.cta}
            <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>

        <p className="mx-auto mt-8 max-w-md text-sm text-sand-faint">
          {t.hero.fineprint}
        </p>
      </div>
    </section>
  );
}
