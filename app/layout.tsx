import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "500"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Eker Erşan | Hair artist and educator",
  description:
    "Eker Erşan: hair artist, educator and QOS Pro Global Ambassador, Istanbul.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const revealReadyScript = `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("reveal-ready")}}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealReadyScript }} />
      </head>
      <body>
        <noscript>
          <style>{`html.reveal-ready [data-reveal],html.reveal-ready [data-reveal="text"],html.reveal-ready [data-reveal="photo"]{opacity:1;transform:none;clip-path:none}`}</style>
        </noscript>
        <LanguageProvider>
          <ScrollReveal>
            <SiteHeader />
            {children}
            <SiteFooter />
          </ScrollReveal>
        </LanguageProvider>
      </body>
    </html>
  );
}
