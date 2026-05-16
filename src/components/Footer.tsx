"use client";
import { useLang } from "./LangContext";
import { UI } from "@/lib/data";

export default function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="hair-t pt-16 pb-20 bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1fr_auto] gap-12 items-end">
        <div className="max-w-2xl">
          <div className="display text-5xl sm:text-6xl font-black leading-tight prism-text">
            {t(UI.brand)}
          </div>
          <div className="display text-base text-ink-200/80 mt-3">{t(UI.subtitle)}</div>
          <p className="mt-8 text-sm text-ink-200/70 leading-relaxed max-w-xl">{t(UI.footer.line2)}</p>
        </div>
        <div className="text-sm text-ink-300/65 space-y-3 lg:text-right numerals">
          <div>{t(UI.footer.line1)}</div>
          <div className="flex gap-5 lg:justify-end">
            <a
              href="https://psyverse.fun"
              className="hover:text-ink-50 transition-colors underline-offset-4 hover:underline"
            >
              psyverse.fun
            </a>
            <a
              href="https://psyverse.fun/atlas.html"
              className="hover:text-ink-50 transition-colors underline-offset-4 hover:underline"
            >
              atlas
            </a>
            <a
              href="https://github.com/gewenbo888/seven-tongues"
              className="hover:text-ink-50 transition-colors underline-offset-4 hover:underline"
            >
              github
            </a>
          </div>
          <div className="text-xs text-ink-300/45">
            {lang === "en" ? "© Gewenbo · 2026" : "© Gewenbo · 二〇二六"}
          </div>
        </div>
      </div>
      <div className="mt-14 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="prism-bar h-px opacity-70" />
      </div>
    </footer>
  );
}
