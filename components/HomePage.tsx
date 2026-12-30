"use client";

import { useState } from "react";
import { HeroVideo } from "@/components/HeroVideo";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/ScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";
import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF, PHOTO_ORDER } from "@/lib/site";

export function HomePage() {
  const { t } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPhoto = (id: (typeof PHOTO_ORDER)[number]) => {
    setLightboxIndex(PHOTO_ORDER.indexOf(id));
  };

  return (
    <main>
      <section id="home">
        <HeroVideo label={t.photoHero} />
        <h1>
          <span>{t.heroLine1}</span>
          <em>{t.heroLine2}</em>
        </h1>
        <div className="i">
          <p>{t.heroLead}</p>
          <p>
            <a href="#work">{t.heroCta}</a>
          </p>
        </div>
      </section>

      <section id="about">
        <div>
          <PhotoSlot
            id="about"
            label={t.photoAbout}
            onClick={() => openPhoto("about")}
          />
        </div>
        <div>
          <Reveal as="h2">{t.aboutTitle}</Reveal>
          <Reveal as="p" className="q" delay={0.12}>
            {t.aboutQuote}
          </Reveal>
          <Reveal as="p" delay={0.22}>
            {t.aboutBody1}
          </Reveal>
          <Reveal as="p" delay={0.32}>
            {t.aboutBody2}
          </Reveal>
        </div>
      </section>

      <section id="work">
        <Reveal as="h2">{t.workTitle}</Reveal>
        <div className="spread">
          <PhotoSlot
            id="workBrunette"
            className="a"
            label={t.photoWorkBrunette}
            onClick={() => openPhoto("workBrunette")}
          />
          <PhotoSlot
            id="workBlonde"
            className="b"
            revealDelay={0.12}
            label={t.photoWorkBlonde}
            onClick={() => openPhoto("workBlonde")}
          />
          <PhotoSlot
            id="workDetail"
            className="d"
            revealDelay={0.18}
            label={t.photoWorkDetail}
            onClick={() => openPhoto("workDetail")}
          />
          <PhotoSlot
            id="workStyle"
            className="e"
            revealDelay={0.28}
            label={t.photoWorkStyle}
            onClick={() => openPhoto("workStyle")}
          />
        </div>
      </section>

      <section id="world">
        <Reveal as="h2">{t.worldTitle}</Reveal>
        <article>
          <Reveal as="p" className="name">
            Mehmet Tatlı
          </Reveal>
          <PhotoSlot
            id="salon"
            className="founder"
            revealDelay={0.1}
            label={t.photoSalon}
            onClick={() => openPhoto("salon")}
          />
          <Reveal delay={0.18}>
            <h3>{t.founder}</h3>
            <ul>
              <li>Mehmet Tatlı Marmara Forum</li>
              <li>Mehmet Tatlı Beşiktaş</li>
            </ul>
          </Reveal>
        </article>
        <article>
          <PhotoSlot
            id="qos"
            label={t.photoQos}
            onClick={() => openPhoto("qos")}
          />
          <Reveal delay={0.12}>
            <p className="name qos">QOS Pro</p>
            <h3>{t.ambassador}</h3>
          </Reveal>
        </article>
      </section>

      <section id="contact">
        <Reveal as="h2">{t.contactTitle}</Reveal>
        <Reveal
          as="a"
          className="tel"
          href={PHONE_HREF}
          delay={0.12}
        >
          {PHONE_DISPLAY}
        </Reveal>
        <Reveal className="cta" delay={0.22}>
          <a href={PHONE_HREF}>{t.contactCta}</a>
          <a href="#work">{t.contactWork}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
            Instagram @ekerersan
          </a>
        </Reveal>
      </section>

      <PhotoLightbox index={lightboxIndex} onIndexChange={setLightboxIndex} />
    </main>
  );
}
