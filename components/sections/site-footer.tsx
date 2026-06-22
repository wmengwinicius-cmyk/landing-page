"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";
import { useI18n } from "@/lib/i18n/provider";
import { site } from "@/lib/site";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer id="contato" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-16 pb-10 sm:px-8">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.3fr] md:gap-10">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-sand-dim">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-cream">
            {t.footer.contactTitle}
          </h4>
          <ul className="mt-5 flex flex-col gap-4 text-[0.95rem] text-sand-bright">
            <li className="flex items-center gap-3">
              <MapPin className="size-[18px] shrink-0 text-gold" aria-hidden="true" />
              {t.footer.location}
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-cream"
              >
                <Phone className="size-[18px] shrink-0 text-gold" aria-hidden="true" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 break-all transition-colors hover:text-cream"
              >
                <Mail className="size-[18px] shrink-0 text-gold" aria-hidden="true" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-cream">
            {t.footer.legalTitle}
          </h4>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-sand-dim">
            {t.footer.legalBody}
          </p>
        </div>
      </div>

      <Separator className="my-8 bg-gold/10" />

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-sand-faint">
        <span>{t.footer.copyright}</span>
        <span className="text-gold" aria-hidden="true">
          •
        </span>
        <a href="#" className="transition-colors hover:text-sand-bright">
          {t.footer.privacy}
        </a>
        <span className="text-gold" aria-hidden="true">
          •
        </span>
        <a href="#" className="transition-colors hover:text-sand-bright">
          {t.footer.legalLink}
        </a>
      </div>
    </footer>
  );
}
