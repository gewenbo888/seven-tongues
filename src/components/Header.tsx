"use client";
import { useLang } from "./LangContext";
import { UI } from "@/lib/data";

const NAV_IDS = ["matrix", "channels", "brownian", "timeline", "future", "test"];

export default function Header() {
  const { lang, toggle, t } = useLang();
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-ink-950/70 hair-b">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-14 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-baseline gap-3 group">
          <span className="display text-2xl prism-text font-black tracking-tight">7</span>
          <span className="display text-base sm:text-lg font-medium">
            {t(UI.brand)}
          </span>
          <span className="hidden sm:inline text-xs text-ink-300/60 numerals tracking-wider uppercase">
            {t(UI.subtitle)}
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-5 text-[12px] uppercase tracking-[0.18em] text-ink-200/70">
          {t(UI.nav).map((label, i) => (
            <a key={NAV_IDS[i]} href={`#${NAV_IDS[i]}`} className="hover:text-ink-50 transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <button
          onClick={toggle}
          aria-label="Toggle language"
          className="display text-sm px-3 py-1 rounded-full hair hover:bg-ink-50/5 transition-colors numerals"
        >
          {lang === "en" ? "中" : "EN"}
        </button>
      </div>
      <div className="prism-bar h-px w-full opacity-70" />
    </header>
  );
}
