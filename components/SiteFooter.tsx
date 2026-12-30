"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/ScrollReveal";
import {
  FADEZY_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer" aria-label={t.footerAria}>
      <div className="site-footer__grid">
        <Reveal>
          <a className="site-footer__brand" href="#home">
            {t.brand}
          </a>
          <p className="site-footer__meta">
            {t.footerRole}
            <br />
            {t.footerPlace}
          </p>
        </Reveal>

        <Reveal role="navigation" aria-label={t.footerNavAria} delay={0.1}>
          <span className="site-footer__label">{t.footerNavLabel}</span>
          <div className="site-footer__links">
            <a href="#about">{t.navAbout}</a>
            <a href="#work">{t.navWork}</a>
            <a href="#world">{t.navWorld}</a>
            <a href="#contact">{t.navContact}</a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <span className="site-footer__label">{t.footerStudioLabel}</span>
          <div className="site-footer__links">
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
              Instagram @ekerersan
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="site-footer__bottom">
        <p>
          © Eker Erşan. {t.footerRights}
        </p>
        <p className="site-footer__credit">
          {t.footerPowered}{" "}
          <a href={FADEZY_URL} target="_blank" rel="noopener">
            Fadezy
          </a>
        </p>
        <a href="#home">{t.footerTop}</a>
      </Reveal>
    </footer>
  );
}
