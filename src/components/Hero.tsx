"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, UI } from "@/lib/data";

export default function Hero() {
  const { t, lang } = useLang();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-24 pb-32 sm:pt-32 sm:pb-44 grid lg:grid-cols-[1.05fr_1fr] gap-16 items-start">
        <div>
          <div className="text-[11px] uppercase tracking-[0.3em] text-ink-300/70 mb-6 numerals">
            {t(UI.hero.eyebrow)}
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.02]"
          >
            {t(UI.hero.title)}
          </motion.h1>
          <p className="mt-8 text-lg leading-relaxed text-ink-100/85 max-w-xl">
            {t(UI.hero.body)}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-[12px] uppercase tracking-[0.18em]">
            <a href="#matrix" className="px-4 py-2 hair rounded-full hover:bg-ink-50/5 transition-colors">
              {lang === "en" ? "Open the matrix" : "进入矩阵"} →
            </a>
            <a href="#brownian" className="px-4 py-2 rounded-full text-ink-300/70 hover:text-ink-50 transition-colors">
              {lang === "en" ? "Why no taste-language?" : "为何没有味觉语言？"}
            </a>
          </div>
        </div>

        <Prism />
      </div>
    </section>
  );
}

function Prism() {
  const { lang } = useLang();
  return (
    <div className="relative h-[420px] sm:h-[520px] flex items-center">
      {/* Beam coming in */}
      <svg viewBox="0 0 600 520" className="absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="beam" x1="0" y1="260" x2="220" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f5f1e8" stopOpacity="0" />
            <stop offset="1" stopColor="#f5f1e8" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="rainbow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a78bfa" />
            <stop offset=".166" stopColor="#6366f1" />
            <stop offset=".333" stopColor="#3b82f6" />
            <stop offset=".5" stopColor="#10b981" />
            <stop offset=".666" stopColor="#eab308" />
            <stop offset=".833" stopColor="#f97316" />
            <stop offset="1" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        {/* incoming beam */}
        <rect x="0" y="256" width="220" height="8" fill="url(#beam)" />
        {/* triangle prism */}
        <polygon points="220,360 320,160 420,360" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        {/* refracted bands */}
        {SENSES.map((s, i) => {
          const yStart = 256 + 4;
          const yEnd = 80 + i * 56;
          return (
            <g key={s.key}>
              <motion.line
                x1="320" y1="280"
                x2="600" y2={yEnd}
                stroke={s.hex}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 1.2, delay: 0.5 + i * 0.08 }}
              />
              <motion.circle
                cx="600" cy={yEnd} r="3.5" fill={s.hex}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 1.6 + i * 0.08 }}
              />
            </g>
          );
        })}
      </svg>
      {/* Labels on the right */}
      <div className="absolute right-0 top-0 h-full w-[200px] hidden sm:flex flex-col justify-around text-right text-[11px] uppercase tracking-[0.18em]">
        {SENSES.map((s, i) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.6 + i * 0.08 }}
            className="flex flex-col items-end"
          >
            <span className="display text-base normal-case tracking-tight" style={{ color: s.hex }}>
              {s.name[lang]}
            </span>
            <span className="text-ink-300/60 mt-0.5 numerals">{s.bandwidthLabel[lang]}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
