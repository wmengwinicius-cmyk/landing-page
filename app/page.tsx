import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Audience } from "@/components/sections/audience";
import { Visas } from "@/components/sections/visas";
import { About } from "@/components/sections/about";
import { Expert } from "@/components/sections/expert";
import { Transparency } from "@/components/sections/transparency";
import { FinalCta } from "@/components/sections/final-cta";
import { Disclaimer } from "@/components/sections/disclaimer";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Audience />
        <Visas />
        <About />
        <Expert />
        <Transparency />
        <FinalCta />
        <Disclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
