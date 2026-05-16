"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLang } from "./LangContext";
import { UI } from "@/lib/data";
import { SectionTitle } from "./Matrix";

export default function Brownian() {
  const { t, lang } = useLang();
  return (
    <section id="brownian" className="hair-t hair-b py-24 sm:py-32 bg-ink-950/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="03" title={t(UI.brownian.title)} body={t(UI.brownian.body)} />

        <div className="mt-14 grid lg:grid-cols-2 gap-12 items-start">
          <DiffusionCanvas />
          <div className="space-y-4 text-ink-100/85 leading-relaxed text-lg max-w-xl">
            <p>
              {lang === "en"
                ? "A photon travels in a straight line at the speed of light. A pressure wave fans out predictably in air. Skin pressure stays exactly where you put it. Each of those carriers is geometrically tame — language can grip them."
                : "光子以光速沿直线前进。空气中的压力波以可预测的方式扩散。皮肤上的压力恰好停留在你按下的位置。这些载体在几何上都是温顺的——语言可以抓住它们。"}
            </p>
            <p>
              {lang === "en"
                ? "Taste and smell ride molecules. Molecules in fluid or air execute Brownian motion: thermal fluctuations push them in random directions every microsecond. There is no way to keep a molecule in a meaningful place long enough to record a symbol on it."
                : "味觉与嗅觉乘坐分子。流体或空气中的分子做布朗运动：热扰动以微秒为单位把它们推向随机方向。你无法让一个分子在某个有意义的位置停留足够长的时间，以在其上记录一个符号。"}
            </p>
            <p>
              {lang === "en"
                ? "This is the deep reason no human writing system has emerged in these two channels. It is not cultural — it is statistical mechanics. Other species evolved instincts (pheromones, scent boundaries) precisely because they did not need recording: identity is the same molecule every time."
                : "这就是味觉与嗅觉两条通道始终没有出现人类书写系统的深层原因。它不是文化问题——它是统计力学。其他物种正是因为不需要「记录」——身份每次都是同一种分子——才演化出了本能（信息素、气味边界）。"}
            </p>
            <p className="display text-base text-ink-200/80 border-l-2 border-sense-smell pl-4 mt-6">
              {t(UI.brownian.note)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DiffusionCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    const W = (c.width = c.clientWidth * dpr);
    const H = (c.height = c.clientHeight * dpr);
    ctx.scale(dpr, dpr);

    const N = 80;
    const molecules = Array.from({ length: N }).map(() => ({
      x: c.clientWidth / 2,
      y: c.clientHeight / 2,
      hex: Math.random() < 0.5 ? "#10b981" : "#eab308",
    }));
    const photon = { x: 0, y: c.clientHeight / 2, dir: 1 };

    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(40, now - last);
      last = now;
      // fade
      ctx.fillStyle = "rgba(7,6,10,0.18)";
      ctx.fillRect(0, 0, c.clientWidth, c.clientHeight);

      // Brownian molecules
      for (const m of molecules) {
        m.x += (Math.random() - 0.5) * 2.4;
        m.y += (Math.random() - 0.5) * 2.4;
        // gentle drift downstream like air current
        m.x += 0.18;
        m.y += 0.04;
        if (m.x < 0 || m.x > c.clientWidth || m.y < 0 || m.y > c.clientHeight) {
          m.x = c.clientWidth / 2 + (Math.random() - 0.5) * 30;
          m.y = c.clientHeight / 2 + (Math.random() - 0.5) * 30;
        }
        ctx.beginPath();
        ctx.fillStyle = m.hex;
        ctx.globalAlpha = 0.78;
        ctx.arc(m.x, m.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Photon: deterministic straight line
      photon.x += 2.4 * photon.dir;
      if (photon.x > c.clientWidth) {
        photon.x = 0;
      }
      ctx.beginPath();
      ctx.strokeStyle = "rgba(245,241,232,0.85)";
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1.2;
      ctx.moveTo(photon.x - 26, photon.y);
      ctx.lineTo(photon.x, photon.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.fillStyle = "#f5f1e8";
      ctx.arc(photon.x, photon.y, 2.4, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  const { lang } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative rounded-xl overflow-hidden hair"
    >
      <canvas ref={ref} className="block w-full h-[340px] sm:h-[380px]" />
      <div className="absolute top-3 left-4 text-[10px] uppercase tracking-[0.2em] text-ink-300/70">
        {lang === "en" ? "Live: photon vs molecules" : "实时：光子 vs 分子"}
      </div>
      <div className="absolute bottom-3 left-4 right-4 flex justify-between text-[10px] text-ink-300/55 numerals">
        <span>{lang === "en" ? "Photon — straight, archivable" : "光子 — 直线、可归档"}</span>
        <span>{lang === "en" ? "Molecule — Brownian, lost" : "分子 — 布朗运动、流失"}</span>
      </div>
    </motion.div>
  );
}
