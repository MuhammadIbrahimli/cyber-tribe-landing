"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/site";

const nav = [
  { id: "pc", label: "PC", action: "scroll" as const },
  { id: "ps5", label: "PS5", action: "ps5" as const },
  { id: "qelyan", label: "Qəlyan", action: "qelyan" as const },
  { id: "kampaniyalar", label: "Kampaniyalar", action: "scroll" as const },
  { id: "qaydalar", label: "Qaydalar", action: "scroll" as const },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  function scrollTo(id: string) {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function goPs5() {
    window.dispatchEvent(
      new CustomEvent("cyber-pricing-tab", { detail: "ps5" })
    );
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("ps5-qelyan")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function goQelyan() {
    window.dispatchEvent(
      new CustomEvent("cyber-pricing-tab", { detail: "ps5" })
    );
    setOpen(false);
    requestAnimationFrame(() => {
      document.getElementById("ps5-qelyan")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => {
        document
          .getElementById("qelyan-blok")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 280);
    });
  }

  function handleNav(item: (typeof nav)[number]) {
    if (item.action === "ps5") {
      goPs5();
      return;
    }
    if (item.action === "qelyan") {
      goQelyan();
      return;
    }
    setOpen(false);
    scrollTo(item.id);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-red-900/40 bg-[#07070c]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={() => {
            scrollTo("top");
            setOpen(false);
          }}
          className="flex min-w-0 items-center gap-2 text-left"
        >
          <span className="font-display truncate text-lg font-bold tracking-tight text-red-500 md:text-xl">
            {siteConfig.name}
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-zinc-400 lg:inline">
            {siteConfig.tagline}
          </span>
        </button>

        <nav className="hidden flex-wrap items-center justify-end gap-0.5 lg:flex">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item)}
              className="rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-red-950/50 hover:text-red-400 xl:px-3"
            >
              {item.label}
            </button>
          ))}
          <a
            href={siteConfig.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-2.5 py-2 text-sm font-medium text-amber-400/90 transition hover:bg-amber-950/40 hover:text-amber-300 xl:px-3"
          >
            Menyu
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-red-900/50 lg:hidden"
          aria-label="Menyu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-0.5 w-5 bg-red-500" />
          <span className="h-0.5 w-5 bg-red-500" />
          <span className="h-0.5 w-5 bg-red-500" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-red-900/40 lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item)}
                  className="rounded-lg py-2 text-left text-zinc-200"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={siteConfig.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="rounded-lg py-2 text-amber-400"
              >
                Menyu (xarici keçid)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
