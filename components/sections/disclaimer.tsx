"use client";

import { useI18n } from "@/lib/i18n/provider";

export function Disclaimer() {
  const { t } = useI18n();

  return (
    <section className="border-y border-gold/10 px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h3 className="font-serif text-2xl font-bold text-cream sm:text-[1.75rem]">
          {t.disclaimer.title}
        </h3>
        <p className="mt-5 text-base leading-relaxed text-sand-dim">
          {t.disclaimer.body}
        </p>
      </div>
    </section>
  );
}
