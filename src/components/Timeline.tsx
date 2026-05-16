"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, TIMELINE, UI } from "@/lib/data";
import { SectionTitle } from "./Matrix";

// Map years to a non-linear axis: log-compress deep history so 2026 doesn't drown 4M BCE.
function yearToX(y: number): number {
  const now = 2026;
  const diff = now - y;
  if (diff <= 0) return 1;
  return 1 - Math.log10(1 + diff) / Math.log10(1 + 1e9);
}

// Greedy assignment of events to 4 vertical lanes — 2 above, 2 below — so neighbours don't collide.
function assignLanes(events: typeof TIMELINE, minGap: number) {
  const laneEnd = [0, 0, 0, 0];
  const lanes: number[] = [];
  events.forEach((ev) => {
    const x = yearToX(ev.year) * 100;
    let lane = -1;
    for (let i = 0; i < 4; i++) {
      if (x - laneEnd[i] >= minGap) {
        lane = i;
        break;
      }
    }
    if (lane === -1) lane = lanes.length % 4;
    laneEnd[lane] = x;
    lanes.push(lane);
  });
  return lanes;
}

export default function Timeline() {
  const { t, lang } = useLang();
  // Sort by year ascending so greedy lane-packing works left-to-right
  const events = [...TIMELINE].sort((a, b) => a.year - b.year);
  const lanes = assignLanes(events, 9); // 9% min horizontal gap per lane
  // Vertical positions for the 4 lanes (percent from top of plot)
  const laneY = [4, 22, 66, 86]; // 2 above the axis, 2 below
  const labelAbove = [true, true, false, false];

  return (
    <section id="timeline" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="04" title={t(UI.timeline.title)} body={t(UI.timeline.body)} />

        <div className="mt-16 relative">
          <div className="relative h-[520px]">
            {/* Axis at vertical middle */}
            <div className="absolute left-0 right-0 top-1/2 h-px prism-bar opacity-35" />
            <div className="absolute left-0 right-0 top-1/2 h-px bg-ink-50/10" />

            {events.map((ev, i) => {
              const sense = SENSES.find((s) => s.key === ev.sense)!;
              const x = yearToX(ev.year) * 100;
              const lane = lanes[i];
              const yTop = laneY[lane];
              const above = labelAbove[lane];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.55, delay: 0.03 * i }}
                  className="absolute"
                  style={{
                    left: `${x}%`,
                    top: `${yTop}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  <div className={`flex flex-col items-center ${above ? "" : "flex-col-reverse"}`}>
                    <div
                      className="display text-[10px] leading-snug tracking-[0.04em] text-center w-[96px] break-words"
                      style={{ color: sense.hex }}
                    >
                      {ev.label[lang]}
                    </div>
                    <div
                      className="w-px mt-1 mb-1"
                      style={{
                        background: sense.hex,
                        height: above ? `${50 - yTop - 2}vh` : "0",
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}

            {/* Connector lines drawn separately with absolute height so they reach the axis cleanly */}
            <svg viewBox="0 0 1000 520" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
              {events.map((ev, i) => {
                const sense = SENSES.find((s) => s.key === ev.sense)!;
                const x = yearToX(ev.year) * 1000;
                const lane = lanes[i];
                const yLabel = (laneY[lane] / 100) * 520;
                const yAxis = 260;
                const labelHeightApprox = 28;
                const above = labelAbove[lane];
                const yLineStart = above ? yLabel + labelHeightApprox : yLabel - 6;
                const yLineEnd = yAxis;
                return (
                  <line
                    key={`line-${i}`}
                    x1={x}
                    x2={x}
                    y1={Math.min(yLineStart, yLineEnd)}
                    y2={Math.max(yLineStart, yLineEnd)}
                    stroke={sense.hex}
                    strokeWidth="1"
                    opacity="0.55"
                  />
                );
              })}
              {/* Dots on the axis */}
              {events.map((ev, i) => {
                const sense = SENSES.find((s) => s.key === ev.sense)!;
                const x = yearToX(ev.year) * 1000;
                return (
                  <circle
                    key={`dot-${i}`}
                    cx={x}
                    cy={260}
                    r="3.5"
                    fill={sense.hex}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        <div className="mt-6 flex justify-between text-[11px] uppercase tracking-[0.2em] text-ink-300/55 numerals">
          <span>{lang === "en" ? "Deep past · pre-human" : "远古 · 前人类"}</span>
          <span>{lang === "en" ? "Antiquity" : "古代"}</span>
          <span>{lang === "en" ? "Industrial era" : "工业时代"}</span>
          <span>{lang === "en" ? "Now · 2026" : "当下 · 2026"}</span>
        </div>
      </div>
    </section>
  );
}
