"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, TONGUES, UI, type SenseKey, type Tongue } from "@/lib/data";

export default function Matrix() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<Tongue | null>(null);

  // Build a 3-row grid keyed by sense column
  const cellsBySense: Record<SenseKey, Tongue[]> = {
    vision: [], hearing: [], touch: [], taste: [], smell: [], body: [], cortex: [],
  };
  for (const tg of TONGUES) cellsBySense[tg.sense].push(tg);
  const maxRows = Math.max(...Object.values(cellsBySense).map((v) => v.length));

  return (
    <section id="matrix" className="hair-t hair-b py-24 sm:py-32 relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="01" title={t(UI.matrix.title)} body={t(UI.matrix.body)} />

        {/* Column headers */}
        <div className="mt-12 grid grid-cols-7 gap-0">
          {SENSES.map((s) => (
            <div
              key={s.key}
              className="text-center pb-3 hair-b"
            >
              <div
                className="display text-sm sm:text-base font-semibold leading-tight px-2"
                style={{ color: s.hex }}
              >
                {s.name[lang]}
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink-300/60 mt-1 numerals">
                {s.organ[lang]}
              </div>
            </div>
          ))}
        </div>

        {/* Rows of tongues */}
        <div className="grid grid-cols-7">
          {Array.from({ length: maxRows }).map((_, rowIdx) =>
            SENSES.map((s) => {
              const tg = cellsBySense[s.key][rowIdx];
              return (
                <div key={`${s.key}-${rowIdx}`} className="hair-r last:border-r-0 hair-b">
                  {tg ? (
                    <button
                      onClick={() => setActive(tg)}
                      className="cell-link block w-full text-left p-3 sm:p-4 min-h-[110px] sm:min-h-[130px] hover:bg-ink-50/[0.025]"
                    >
                      <div
                        className="text-2xl sm:text-3xl display font-medium mb-2"
                        style={{ color: s.hex }}
                      >
                        {tg.example ?? "·"}
                      </div>
                      <div className="text-[13px] leading-snug">{tg.name[lang]}</div>
                      <div className="text-[10px] text-ink-300/55 mt-1 numerals">
                        {tg.bornLabel[lang]}
                      </div>
                    </button>
                  ) : (
                    <EmptyCell sense={s.key} />
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Brownian note as floating annotation */}
        <p className="mt-6 text-xs text-ink-300/55 italic max-w-2xl">
          {lang === "en"
            ? "Empty cells in Taste and Smell are not coincidences. See §03: The Brownian Problem."
            : "味觉与嗅觉栏的空白并非偶然。详见 §03 布朗困境。"}
        </p>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && <TongueModal tongue={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

function EmptyCell({ sense }: { sense: SenseKey }) {
  const { lang } = useLang();
  const isMolecular = sense === "taste" || sense === "smell";
  return (
    <div className="p-3 sm:p-4 min-h-[110px] sm:min-h-[130px] flex items-center justify-center text-center">
      {isMolecular ? (
        <span className="text-[10px] uppercase tracking-[0.2em] text-ink-300/40">
          {lang === "en" ? "Brownian void" : "布朗空白"}
        </span>
      ) : (
        <span className="text-[10px] uppercase tracking-[0.2em] text-ink-300/30">
          {lang === "en" ? "unwritten" : "尚未书写"}
        </span>
      )}
    </div>
  );
}

function TongueModal({ tongue, onClose }: { tongue: Tongue; onClose: () => void }) {
  const { t, lang } = useLang();
  const sense = SENSES.find((s) => s.key === tongue.sense)!;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink-950/85 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full bg-ink-900 rounded-2xl hair p-8 sm:p-10"
      >
        <div
          className="absolute -top-px left-0 right-0 h-px"
          style={{ background: sense.hex, opacity: 0.7 }}
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-ink-300/70 hover:text-ink-50 text-2xl"
          aria-label="close"
        >
          ×
        </button>
        <div className="text-[11px] uppercase tracking-[0.25em] mb-3" style={{ color: sense.hex }}>
          {sense.name[lang]} · {sense.organ[lang]}
        </div>
        <h3 className="display text-4xl sm:text-5xl font-black leading-tight">
          {tongue.name[lang]}
        </h3>
        {tongue.example && (
          <div className="display text-5xl mt-4 mb-2" style={{ color: sense.hex }}>
            {tongue.example}
          </div>
        )}
        <div className="text-[12px] uppercase tracking-[0.18em] text-ink-300/70 numerals">
          {tongue.bornLabel[lang]}
        </div>
        <p className="mt-6 leading-relaxed text-ink-100/85">{tongue.body[lang]}</p>
        <div className="mt-8 text-[11px] uppercase tracking-[0.2em] text-ink-300/55">
          {lang === "en" ? "Channel" : "通道"}: {sense.carrier[lang]} · {sense.bandwidthLabel[lang]}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SectionTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-[11px] uppercase tracking-[0.3em] text-ink-300/60 numerals mb-3">
        §{eyebrow}
      </div>
      <h2 className="display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      <p className="mt-5 text-ink-100/80 leading-relaxed max-w-2xl">{body}</p>
    </div>
  );
}
