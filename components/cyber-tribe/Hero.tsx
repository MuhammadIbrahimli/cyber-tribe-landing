"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { BronButton } from "./BronButton";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-red-900/30 bg-gradient-to-b from-[#0a0a0f] via-[#0f0510] to-[#07070c] px-4 py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-red-600/20 blur-[100px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-fuchsia-900/20 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 49.5%, #ef4444 49.5%, #ef4444 50.5%, transparent 50.5%), linear-gradient(0deg, transparent 49.5%, #ef4444 49.5%, #ef4444 50.5%, transparent 50.5%)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-red-400/90"
        >
          Oyun · PS5 · Qəlyan
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl"
        >
          {siteConfig.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-4 text-lg text-zinc-400 md:text-xl"
        >
          Premium oyun təcrübəsi — Komfort və VIP zonalar, yüksək Hz monitorlar,
          tribal kiber estetika.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3 text-center sm:gap-4"
        >
          {(
            [
              { value: siteConfig.venueStats.pcCount, label: "PC" },
              { value: siteConfig.venueStats.ps5Count, label: "PS5" },
              { value: siteConfig.venueStats.bootcampCount, label: "Bootcamp" },
            ] as const
          ).map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-red-900/50 bg-black/30 px-2 py-3 sm:px-3"
            >
              <div className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <BronButton />
          <a
            href="#pc"
            className="text-sm font-medium text-zinc-400 underline-offset-4 hover:text-red-400 hover:underline"
          >
            Avadanlıqlara bax
          </a>
        </motion.div>
      </div>
    </section>
  );
}
