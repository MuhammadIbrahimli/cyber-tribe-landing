"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BronButton } from "./BronButton";

type TabId = "pc" | "ps5";

const row =
  "flex flex-col gap-1 border-b border-zinc-800/80 py-3 sm:flex-row sm:items-center sm:justify-between";
const price = "font-mono text-red-400 tabular-nums";

export function PricingTabs() {
  const [tab, setTab] = useState<TabId>("pc");

  useEffect(() => {
    function onTabEvent(e: Event) {
      const detail = (e as CustomEvent<TabId>).detail;
      if (detail === "ps5") setTab("ps5");
      if (detail === "pc") setTab("pc");
    }
    window.addEventListener("cyber-pricing-tab", onTabEvent as EventListener);
    return () =>
      window.removeEventListener(
        "cyber-pricing-tab",
        onTabEvent as EventListener
      );
  }, []);

  return (
    <section
      id="ps5-qelyan"
      className="scroll-mt-24 border-t border-red-900/25 bg-[#060609] px-4 py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Qiymətlər
          </h2>
          <p className="mt-2 text-zinc-400">
            PC və PS5 / Qəlyan — ani keçid ilə
          </p>
        </div>

        <div
          className="mt-10 flex justify-center gap-2 rounded-2xl border border-red-900/40 bg-black/40 p-1.5 backdrop-blur-sm"
          role="tablist"
          aria-label="Qiymət bölmələri"
        >
          {(
            [
              ["pc", "PC"],
              ["ps5", "PS5 & Qəlyan"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`relative flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition md:text-base ${
                tab === id
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {tab === id && (
                <motion.span
                  layoutId="pricing-tab-pill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-red-600 to-red-900 shadow-lg shadow-red-900/40"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-8 min-h-[420px]">
          <AnimatePresence mode="wait">
            {tab === "pc" && (
              <motion.div
                key="pc"
                role="tabpanel"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-red-900/35 bg-zinc-950/80 p-5 md:p-8"
              >
                <h3 className="font-display text-lg font-bold text-red-400">
                  PC — Tariflər (Komfort / VIP)
                </h3>
                <div className="mt-4 space-y-0 text-sm text-zinc-200 md:text-base">
                  <div className={row}>
                    <span>1 Saat (02:00 - 17:00)</span>
                    <span className={price}>1.8 ₼ / 2.5 ₼</span>
                  </div>
                  <div className={row}>
                    <span>1 Saat (17:00 - 02:00)</span>
                    <span className={price}>2 ₼ / 3 ₼</span>
                  </div>
                </div>

                <h4 className="mt-8 font-semibold text-zinc-100">Paketlər</h4>
                <div className="mt-2 space-y-0">
                  <div className={row}>
                    <span>3 Saat</span>
                    <span className={price}>5 ₼ / 7 ₼</span>
                  </div>
                  <div className={row}>
                    <span>5 Saat</span>
                    <span className={price}>8 ₼ / 11 ₼</span>
                  </div>
                </div>

                <h4 className="mt-8 font-semibold text-zinc-100">Marafonlar</h4>
                <div className="mt-2 space-y-0">
                  <div className={row}>
                    <span>Gündüz (10:00 - 17:00, 7 saat)</span>
                    <span className={price}>9 ₼ / 13 ₼</span>
                  </div>
                  <div className={row}>
                    <span>Axşam (17:00 - 00:00, 7 saat)</span>
                    <span className={price}>10 ₼ / 15 ₼</span>
                  </div>
                  <div className={row}>
                    <span>Gecə (23:00 - 06:00, 7 saat)</span>
                    <span className={price}>9 ₼ / 13 ₼</span>
                  </div>
                  <div className={row}>
                    <span>Səhər Oyunçusu (10:00 - 13:00, 3 saat)</span>
                    <span className={price}>3 ₼ / 4.5 ₼</span>
                  </div>
                  <div className={row}>
                    <span>Gecə Oyunçusu (03:00 - 06:00, 3 saat)</span>
                    <span className={price}>3 ₼ / 4.5 ₼</span>
                  </div>
                </div>

                <div className="mt-10 flex justify-center">
                  <BronButton />
                </div>
              </motion.div>
            )}

            {tab === "ps5" && (
              <motion.div
                key="ps5"
                role="tabpanel"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div
                  id="ps5-prices"
                  className="rounded-2xl border border-red-900/35 bg-zinc-950/80 p-5 md:p-8"
                >
                  <h3 className="font-display text-lg font-bold text-red-400">
                    PS5
                  </h3>
                  <div className="mt-4 space-y-0 text-sm text-zinc-200 md:text-base">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      PS5 (1 Saat)
                    </p>
                    <div className={row}>
                      <span>Room 1 (6-8 nəfər)</span>
                      <span className={price}>6 ₼</span>
                    </div>
                    <div className={row}>
                      <span>Room 2 (2 nəfər)</span>
                      <span className={price}>4 ₼</span>
                    </div>
                    <div className={row}>
                      <span>Zona (4 nəfər)</span>
                      <span className={price}>5 ₼</span>
                    </div>
                    <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      PS5 Kampaniya (3 Saat)
                    </p>
                    <div className={row}>
                      <span>Room 1</span>
                      <span className={price}>15 ₼</span>
                    </div>
                    <div className={row}>
                      <span>Room 2</span>
                      <span className={price}>10 ₼</span>
                    </div>
                    <div className={row}>
                      <span>Zona</span>
                      <span className={price}>13 ₼</span>
                    </div>
                  </div>
                </div>

                <div
                  id="qelyan-blok"
                  className="rounded-2xl border border-red-900/35 bg-zinc-950/80 p-5 md:p-8"
                >
                  <h3 className="font-display text-lg font-bold text-red-400">
                    Qəlyan
                  </h3>
                  <div className="mt-4 space-y-4 text-sm text-zinc-200 md:text-base">
                    <div>
                      <span className="font-semibold text-zinc-100">
                        Klassik:
                      </span>{" "}
                      Saxsı: 15 ₼ / Qreypfrut: 20 ₼
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-100">
                        Premium:
                      </span>{" "}
                      Saxsı: 20 ₼ / Qreypfrut: 25 ₼
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pb-2">
                  <BronButton />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
