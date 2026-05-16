"use client";
import { motion } from "framer-motion";
import { useLang } from "./LangContext";
import { SENSES, UI } from "@/lib/data";
import { SectionTitle } from "./Matrix";

export default function Future() {
  const { t, lang } = useLang();
  return (
    <section id="future" className="hair-t hair-b py-24 sm:py-32 bg-ink-950/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="05" title={t(UI.future.title)} body={t(UI.future.body)} />

        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {UI.future.items.map((item, i) => {
            const sense = SENSES.find((s) => s.key === item.sense)!;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative p-7 rounded-2xl hair bg-ink-900/40"
              >
                <div
                  className="absolute -top-px left-6 right-6 h-px"
                  style={{ background: sense.hex }}
                />
                <div className="display numerals text-5xl font-black" style={{ color: sense.hex }}>
                  0{i + 1}
                </div>
                <div className="display text-2xl font-bold mt-3">{item.title[lang]}</div>
                <p className="mt-4 text-ink-100/80 leading-relaxed">{item.body[lang]}</p>
                <div className="mt-5 text-[10px] uppercase tracking-[0.22em] text-ink-300/55">
                  {lang === "en" ? "channel" : "通道"} · {sense.name[lang]}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Applications grid */}
        <div className="mt-20">
          <div className="display text-2xl font-bold mb-4">
            {lang === "en" ? "Practical applications today" : "今日的实践应用"}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            {APPLICATIONS.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="p-5 rounded-xl hair"
              >
                <div className="display text-lg font-semibold mb-1">{a.title[lang]}</div>
                <div className="text-ink-200/75 leading-relaxed">{a.body[lang]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const APPLICATIONS = [
  {
    title: { en: "Education", zh: "教育" },
    body: {
      en: "Channel-matching: visual learners read, kinesthetic learners act it out. The taxonomy gives a vocabulary for what 'learning style' actually means.",
      zh: "通道匹配：视觉型学习者通过阅读，动觉型学习者通过动作。这套分类法为「学习风格」提供了真正可操作的词汇。",
    },
  },
  {
    title: { en: "Accessibility", zh: "无障碍" },
    body: {
      en: "Substitute lost channels with rich ones. Braille for vision, sign for hearing, haptic gloves for both. Every channel can stand in for another.",
      zh: "用富余的通道替换失去的通道。盲文替代视觉，手语替代听觉，触觉手套两者兼可。每条通道都能成为另一条的替身。",
    },
  },
  {
    title: { en: "Brand & Marketing", zh: "品牌与营销" },
    body: {
      en: "Most products only speak one tongue — usually visual. Brands that learn to speak sonic logos, haptic feedback, and signature scent compound across channels.",
      zh: "大多数产品只会说一种语言——通常是视觉。学会同时说音频标识、触觉反馈与签名气味的品牌，能在通道之间叠加复利。",
    },
  },
  {
    title: { en: "AI Training", zh: "AI 训练" },
    body: {
      en: "Multimodal LLMs digitise channels in the order their data is cheap: text → image → audio → video → action. Smell and taste remain unconquered — the data does not yet exist.",
      zh: "多模态大模型按数据廉价程度数字化各通道：文本 → 图像 → 音频 → 视频 → 动作。嗅觉与味觉仍未被攻克——数据尚不存在。",
    },
  },
];
