"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, UI } from "@/lib/data";
import { SectionTitle } from "./Matrix";

export default function Channels() {
  const { t, lang } = useLang();

  // Use log10(bandwidth) for the bar scale so 40 bit/s and 10 Mbit/s both fit.
  const logVals = SENSES.map((s) => Math.log10(s.bandwidth));
  const maxLog = Math.max(...logVals);
  const minLog = Math.min(...logVals);

  return (
    <section id="channels" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="02" title={t(UI.channels.title)} body={t(UI.channels.body)} />

        {/* Bandwidth comparison */}
        <div className="mt-14 grid sm:grid-cols-2 gap-x-12 gap-y-3">
          {SENSES.map((s, i) => {
            const lg = Math.log10(s.bandwidth);
            const pct = ((lg - minLog) / (maxLog - minLog)) * 100;
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="grid grid-cols-[120px_1fr_auto] sm:grid-cols-[140px_1fr_auto] gap-3 items-center py-2"
              >
                <div className="display text-sm font-medium" style={{ color: s.hex }}>
                  {s.name[lang]}
                </div>
                <div className="relative h-2 rounded-full bg-ink-50/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.05, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: s.hex }}
                  />
                </div>
                <div className="text-[11px] text-ink-300/70 numerals tabular-nums text-right">
                  {s.bandwidthLabel[lang]}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Long-form deep dives */}
        <div className="mt-20 space-y-20">
          {SENSES.map((s, i) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-16"
            >
              <div>
                <div
                  className="display font-black numerals text-7xl leading-none"
                  style={{ color: s.hex }}
                >
                  {String(s.index).padStart(2, "0")}
                </div>
                <div className="display text-2xl font-bold mt-2">{s.name[lang]}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-ink-300/60 mt-1 numerals">
                  {s.organ[lang]}
                </div>
                <dl className="mt-6 text-[12px] text-ink-200/80 space-y-2.5">
                  <Row k={lang === "en" ? "Carrier" : "载体"} v={s.carrier[lang]} />
                  <Row k={lang === "en" ? "Bandwidth" : "带宽"} v={s.bandwidthLabel[lang]} />
                  <Row k={lang === "en" ? "Reach" : "传播距离"} v={s.reach[lang]} />
                  <Row k={lang === "en" ? "Persistence" : "持久性"} v={s.persistence[lang]} />
                </dl>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-ink-100/85 max-w-2xl pt-1">
                <p className="display text-xl text-ink-100">{s.blurb[lang]}</p>
                {s.longform[lang].map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[78px_1fr] gap-3">
      <dt className="uppercase tracking-[0.16em] text-ink-300/55 text-[10px] pt-0.5">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
