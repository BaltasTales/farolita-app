"use client";
// One job: remember EN/ES choice and hand strings to every screen.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { STRINGS, type Lang, type Strings } from "@/lib/strings";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; s: Strings };
const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {}, s: STRINGS.en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem("farolita-lang");
    if (saved === "es" || saved === "en") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("farolita-lang", l);
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang, s: STRINGS[lang] as Strings }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): Ctx {
  return useContext(LanguageContext);
}
