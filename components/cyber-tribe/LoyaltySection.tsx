"use client";

import { motion } from "framer-motion";

const levels = [
  {
    name: "Bronze",
    hours: "6+ saat",
    pct: "3%",
    className:
      "border-amber-800/70 bg-gradient-to-br from-amber-950/90 to-zinc-950 text-amber-100",
  },
  {
    name: "Silver",
    hours: "16+ saat",
    pct: "5%",
    className:
      "border-zinc-500/70 bg-gradient-to-br from-zinc-700/40 to-zinc-950 text-zinc-100",
  },
  {
    name: "Gold",
    hours: "31+ saat",
    pct: "10%",
    className:
      "border-amber-500/80 bg-gradient-to-br from-amber-600/50 to-amber-950 text-amber-50",
  },
  {
    name: "Platinum",
    hours: "71+ saat",
    pct: "15%",
    className:
      "border-cyan-500/50 bg-gradient-to-br from-cyan-900/40 to-zinc-950 text-cyan-50",
  },
  {
    name: "Diamond",
    hours: "111+ saat",
    pct: "20% cashback",
    className:
      "border-violet-400/60 bg-gradient-to-br from-violet-900/50 via-fuchsia-900/30 to-zinc-950 text-violet-100",
  },
];

export function LoyaltySection() {
  return (
    <div className="rounded-2xl border border-red-900/30 bg-black/30 p-6 md:p-8">
      <h3 className="font-display text-center text-xl font-bold text-white md:text-2xl">
        Loyallıq səviyyələri
      </h3>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-zinc-400">
        Oynadıqca səviyyə və cashback faizi artır.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 md:gap-4">
        {levels.map((L, i) => (
          <motion.div
            key={L.name}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className={`flex min-w-[140px] flex-col items-center rounded-2xl border-2 px-4 py-4 text-center shadow-lg ${L.className}`}
          >
            <span className="text-xs font-bold uppercase tracking-widest opacity-90">
              {L.name}
            </span>
            <span className="mt-1 text-sm font-semibold">{L.hours}</span>
            <span className="mt-2 rounded-full bg-black/35 px-3 py-1 text-xs font-bold">
              {L.pct}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
