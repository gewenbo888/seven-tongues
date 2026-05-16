"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Lang } from "@/lib/data";

interface Ctx {
  lang: Lang;
  toggle: () => void;
  set: (l: Lang) => void;
  t: <T>(o: Record<Lang, T>) => T;
}

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined"
      ? localStorage.getItem("seven-tongues-lang")
      : null) as Lang | null;
    if (stored === "en" || stored === "zh") {
      setLang(stored);
    } else if (typeof navigator !== "undefined" && navigator.language?.startsWith("zh")) {
      setLang("zh");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("seven-tongues-lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    }
  }, [lang]);

  return (
    <LangContext.Provider
      value={{
        lang,
        toggle: () => setLang((l) => (l === "en" ? "zh" : "en")),
        set: setLang,
        t: (o) => o[lang],
      }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error("LangContext missing");
  return c;
}
