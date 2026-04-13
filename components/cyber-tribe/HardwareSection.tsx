"use client";

import { motion } from "framer-motion";

const komfort = {
  title: "KOMFORT ZONA",
  items: [
    "CPU: Intel Core i5 12400F",
    "GPU: NVIDIA RTX 5060",
    "RAM: 32GB DDR5",
    "Monitor: ASUS VG27AQ1A (270Hz, 23.8\", IPS)",
    "Klaviatura: AJAZZ AK820 75%",
    "Qarnitur: Razer Blackshark V2 X",
    "Siçan: Razer Deathadder Essential",
    "Kreslo: Cougar Armor Elite",
  ],
};

const vip = {
  title: "VIP ZONA",
  items: [
    "CPU: Intel Core i7 12700",
    "GPU: NVIDIA RTX 5070",
    "RAM: 32GB DDR5",
    "Monitor: Alienware AW2523HF (360Hz)",
    "Klaviatura: Razer Huntsman Mini / Epomaker TH80 SE",
    "Qarnitur: HyperX Cloud III Wireless",
    "Siçan: HyperX Pulsefire Haste 2 Wireless",
    "Kreslo: Cougar Armor Elite",
  ],
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function HardwareSection() {
  return (
    <section id="pc" className="scroll-mt-24 px-4 py-16 md:py-22">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-center text-3xl font-bold text-white md:text-4xl">
          PC avadanlığı
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-zinc-400">
          Story üslubunda xüsusiyyətlər — qırmızı çərçivə, aydın spesifikasiya.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {[komfort, vip].map((zone, i) => (
            <motion.article
              key={zone.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={cardVariants}
              className="relative w-full max-w-md mx-auto rounded-2xl border-4 border-red-600 bg-gradient-to-b from-zinc-900 to-black p-5 shadow-[0_0_40px_-10px_rgba(220,38,38,0.45)] md:max-w-none"
            >
              <div className="absolute -right-1 -top-1 h-12 w-12 rounded-br-lg border-r-2 border-t-2 border-red-400/60" />
              <div className="absolute -bottom-1 -left-1 h-10 w-10 rounded-tl-lg border-b-2 border-l-2 border-red-400/40" />

              <div className="flex flex-col">
                <div className="mb-4 flex items-center justify-between border-b border-red-900/60 pb-3">
                  <span className="rounded-full bg-red-600/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {zone.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-red-300/80">
                    @cybertribe
                  </span>
                </div>
                <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-zinc-200 md:text-[15px]">
                  {zone.items.map((line) => (
                    <li
                      key={line}
                      className="rounded-lg border border-zinc-800/80 bg-black/30 px-3 py-2"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
