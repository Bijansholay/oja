"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations, Translations } from "./translations";

interface I18nContextType {
  locale: Language;
  setLocale: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("oja_locale") as Language | null;
      if (saved && translations[saved]) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "en";
      }
    } catch {
      document.documentElement.lang = "en";
    }
  }, []);

  const setLocale = (lang: Language) => {
    const safeLang = translations[lang] ? lang : "en";
    setLocaleState(safeLang);
    try {
      localStorage.setItem("oja_locale", safeLang);
    } catch {}
    if (typeof document !== "undefined") {
      document.documentElement.lang = safeLang;
    }
  };

  const t = translations[locale] || translations.en;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
