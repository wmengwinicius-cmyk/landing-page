import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/provider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://summitvisa.com"),
  title: {
    default: "Summit Visa — Sua porta de entrada para os EUA",
    template: "%s · Summit Visa",
  },
  description:
    "Consultoria premium em imigração americana com foco nos vistos EB-1 e EB-2 NIW. Descubra se o seu perfil se qualifica em menos de 2 minutos.",
  keywords: [
    "EB-1",
    "EB-2 NIW",
    "visto americano",
    "imigração EUA",
    "National Interest Waiver",
    "green card",
  ],
  openGraph: {
    title: "Summit Visa — Sua porta de entrada para os EUA",
    description:
      "Consultoria premium em imigração americana com foco nos vistos EB-1 e EB-2 NIW.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US", "es_ES"],
    siteName: "Summit Visa",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${playfair.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
