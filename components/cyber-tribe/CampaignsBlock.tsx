"use client";

import { motion } from "framer-motion";

const kampaniyalar = [
  {
    title: "Referral",
    body: "Dostunu dəvət et, onun ilk 2 balans artırmasından sənə 20% bonus.",
  },
  {
    title: "Birthday",
    body: "Ad günündə gəl, 5 ₼ bonus al.",
  },
  {
    title: "Food Discount",
    body: "PS5-də 3 saatlıq paket alan müştərilərə yeməklərə 10% endirim.",
  },
  {
    title: "Hookah Deal",
    body: "Premium Saxsı + Klassik Saxsı = 25 AZN.",
  },
];

export function CampaignsBlock() {
  return (
    <div className="mt-10 rounded-2xl border border-red-800/40 bg-gradient-to-b from-red-950/20 to-transparent p-6 md:p-8">
      <h3 className="font-display text-center text-xl font-bold text-white md:text-2xl">
        Kampaniyalar
      </h3>
      <ul className="mx-auto mt-8 grid max-w-3xl gap-4">
        {kampaniyalar.map((k, i) => (
          <motion.li
            key={k.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-4 md:px-6"
          >
            <span className="font-display text-sm font-bold uppercase tracking-wider text-red-400">
              {k.title}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300 md:text-base">
              {k.body}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
