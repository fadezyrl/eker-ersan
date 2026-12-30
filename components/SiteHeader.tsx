"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const NAV_ITEMS = [
  { href: "#about", key: "navAbout" },
  { href: "#work", key: "navWork" },
  { href: "#world", key: "navWorld" },
  { href: "#contact", key: "navContact" },
] as const;

export function SiteHeader() {
  const { t, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuId = useId();
  const lastScrollY = useRef(0);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        if (open || currentY < 24) {
          setHidden(false);
        } else if (delta > 8) {
          setHidden(true);
        } else if (delta < -8) {
          setHidden(false);
        }

        lastScrollY.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 760px)");
    const onChange = () => {
      if (!media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const pageRegions = [
      document.querySelector("main"),
      document.querySelector("footer"),
    ];
    pageRegions.forEach((region) => region?.setAttribute("inert", ""));

    const panel = panelRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = [
        brandRef.current,
        ...panel.querySelectorAll<HTMLElement>("a, button"),
        toggleRef.current,
      ].filter((el): el is HTMLElement => Boolean(el));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      pageRegions.forEach((region) => region?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav
      className={`site-nav${open ? " is-open" : ""}${hidden && !open ? " is-hidden" : ""}`}
      inert={hidden && !open}
    >
      <a ref={brandRef} href="#home" onClick={closeMenu}>
        {t.brand}
      </a>

      <div className="site-nav__links">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href}>
            {t[item.key]}
          </a>
        ))}
      </div>

      <button type="button" id="lang" aria-label={t.langAria} onClick={toggleLang}>
        {t.langToggle}
      </button>

      <button
        ref={toggleRef}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? t.menuClose : t.menuOpen}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-toggle__lines" aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <div
        ref={panelRef}
        id={menuId}
        className="nav-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t.menuAria}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="nav-panel__body">
          <p className="nav-panel__kicker">{t.menuKicker}</p>
          <div className="nav-panel__links">
            {NAV_ITEMS.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span className="nav-panel__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="nav-panel__label">
                  <span>{t[item.key]}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="nav-panel__meta">
          <p>{t.footerPlace}</p>
          <div className="nav-panel__meta-links">
            <a href={PHONE_HREF} onClick={closeMenu}>
              {PHONE_DISPLAY}
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
              Instagram @ekerersan
            </a>
            <button type="button" aria-label={t.langAria} onClick={toggleLang}>
              {t.langToggle}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
