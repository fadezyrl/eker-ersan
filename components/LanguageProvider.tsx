"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { copy, type Copy, type Lang } from "@/lib/copy";

type LanguageContextValue = {
  lang: Lang;
  t: Copy;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_EVENT = "eker-ersan-lang";

let memoryLang: Lang | null = null;

function readStoredLang(): Lang {
  if (memoryLang) return memoryLang;
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "tr";
  } catch {
    return "tr";
  }
}

function subscribeLang(onStoreChange: () => void) {
  const onStorage = () => {
    memoryLang = null;
    onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LANG_EVENT, onStoreChange);
  };
}

function getLangSnapshot(): Lang {
  return readStoredLang();
}

function getLangServerSnapshot(): Lang {
  return "tr";
}

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.title = copy[lang].title;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.setAttribute("content", copy[lang].description);
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  useEffect(() => {
    applyDocumentLang(lang);
    // Next.js metadata can restore the default title after hydration.
    const frame = requestAnimationFrame(() => applyDocumentLang(lang));
    const timer = window.setTimeout(() => applyDocumentLang(lang), 50);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [lang]);

  const toggleLang = useCallback(() => {
    const next: Lang = lang === "tr" ? "en" : "tr";
    memoryLang = next;
    try {
      localStorage.setItem("lang", next);
    } catch {
      // Persistence is optional; memoryLang still drives the UI.
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, [lang]);

  const value = useMemo(
    () => ({ lang, t: copy[lang], toggleLang }),
    [lang, toggleLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
