"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, UI } from "@/lib/data";
import { SectionTitle } from "./Matrix";

export default function SelfTest() {
  const { t, lang } = useLang();
  const [picked, setPicked] = useState<Record<number, boolean>>({});
  const items = UI.test.items;

  const count = Object.values(picked).filter(Boolean).length;
  const total = items.length;

  return (
    <section id="test" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="06" title={t(UI.test.title)} body={t(UI.test.body)} />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => {
            const sense = SENSES.find((s) => s.key === item.sense)!;
            const on = !!picked[i];
            return (
              <motion.button
                key={i}
                onClick={() => setPicked((p) => ({ ...p, [i]: !p[i] }))}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative text-left rounded-2xl p-5 transition-all hair ${
                  on ? "bg-ink-50/[0.05] scale-[1.01]" : "hover:bg-ink-50/[0.025]"
                }`}
                aria-pressed={on}
              >
                <div
                  className="absolute -top-px left-5 right-5 h-px"
                  style={{ background: sense.hex, opacity: on ? 1 : 0.4 }}
                />
                <div
                  className="display text-3xl sm:text-4xl mb-3 leading-tight"
                  style={{ color: on ? sense.hex : "rgba(245,241,232,0.85)" }}
                >
                  {item.prompt}
                </div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-ink-300/60">
                  {sense.name[lang]}
                </div>
                <div className="text-sm text-ink-200/80 mt-1">{item.note[lang]}</div>
                {on && (
                  <div
                    className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center text-[11px]"
                    style={{ background: sense.hex, color: "#07060a" }}
                  >
                    ✓
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-end gap-x-10 gap-y-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.25em] text-ink-300/60 numerals">
              {t(UI.test.cta)}
            </div>
            <div className="display font-black text-7xl numerals leading-none mt-2 prism-text">
              {count}
              <span className="text-ink-300/40 text-3xl numerals"> / {total}</span>
            </div>
          </div>
          <div className="max-w-md text-ink-200/80 text-sm leading-relaxed pb-3">
            {lang === "en"
              ? "Each ✓ is a tongue you carry. Most adults score 4–6 without ever calling them languages. The cortex isn't unilingual — you've been multilingual all along."
              : "每一个 ✓ 都是你已经会说的一种语言。大多数成年人能拿到 4–6 分，却从未把它们当作语言。皮层并非单语者——你一直都是多语者。"}
          </div>
        </div>
      </div>
    </section>
  );
}
