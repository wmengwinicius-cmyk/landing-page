"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useI18n } from "@/lib/i18n/provider";
import { navItems, site } from "@/lib/site";

export function SiteHeader() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-gold/10 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/90 via-ink/50 to-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#home" aria-label="Summit Visa" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "text-[0.95rem] text-sand-bright transition-colors hover:text-cream",
                item.id === "home" && "text-cream",
              )}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <Button
            render={<a href="#cta" />}
            variant="outline"
            className="hidden h-11 rounded-xl border-gold/40 bg-gradient-to-b from-gold/[0.08] to-gold/[0.02] px-6 font-medium text-gold-soft hover:border-gold/60 hover:bg-gold/10 hover:text-cream md:inline-flex"
          >
            {t.nav.cta}
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t.nav.openMenu}
                  className="size-10 text-cream hover:bg-white/5 lg:hidden"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-l border-gold/15 bg-[#0c0a08] p-0"
            >
              <SheetTitle className="sr-only">{t.nav.openMenu}</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="border-b border-gold/10 px-6 py-5">
                  <Logo />
                </div>
                <nav className="flex flex-col gap-1 px-3 py-4">
                  {navItems.map((item) => (
                    <SheetClose
                      key={item.id}
                      render={<a href={`#${item.id}`} />}
                      className="rounded-lg px-3 py-3 text-base text-sand-bright transition-colors hover:bg-gold/10 hover:text-cream"
                    >
                      {t.nav[item.key]}
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto border-t border-gold/10 p-5">
                  <Button
                    render={
                      <a
                        href={site.assessmentUrl}
                        target="_blank"
                        rel="noreferrer"
                      />
                    }
                    className="h-12 w-full rounded-xl bg-gold-cta text-base font-semibold text-[#1c1305] hover:opacity-95"
                  >
                    {t.nav.cta}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
