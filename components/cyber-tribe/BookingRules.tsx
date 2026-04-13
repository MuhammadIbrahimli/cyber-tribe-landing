"use client";

import { motion } from "framer-motion";

const paragraphs = [
  "Biz qonaqlarımızın vaxtını dəyərləndirir və onların asudə vaxtını düzgün planlaşdırmalarına dəstək oluruq.",
  "Siz yerləri WhatsApp nömrəmiz vasitəsilə və ya tətbiq üzərindən bron edə bilərsiniz.",
  "Bron edərkən, yalnız başlama vaxtını deyil, həm də sessiyanın düzgün davametmə müddətini göstərməyə çalışın.",
  "Sessiyanı açarkən, klubda keçirməyi planlaşdırdığınız maksimum ehtimal olunan vaxtı qeyd etməyə çalışın.",
  "Cyber Tribe siz oturduğunuz kompüterdə açdığınız sessiyanın müddətinə əsasən bron etmə hüququnu özündə saxlayır.",
  "Bu o deməkdir ki, sessiyanı uzatmaq istədiyiniz halda kompüter artıq bron oluna bilər və siz bunu edə bilməyəcəksiniz.",
  "Əksər hallarda (99%), belə hallar baş vermir, lakin rahatlığınız üçün vaxtınızı əvvəlcədən planlaşdırmağı və xüsusilə həftəsonları sessiyanı maksimum ehtimal olunan müddətə açmağı tövsiyə edirik.",
];

export function BookingRules() {
  return (
    <section
      id="qaydalar"
      className="scroll-mt-24 border-t border-red-900/25 bg-[#050508] px-4 py-16 md:py-22"
    >
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-center text-3xl font-bold text-white md:text-4xl"
        >
          Bron qaydaları
        </motion.h2>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-zinc-300 md:text-lg">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.04, 0.4) }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
