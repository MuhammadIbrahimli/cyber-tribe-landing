"use client";

import { motion } from "framer-motion";
import { getWhatsAppBronLink } from "@/lib/site";

type Props = {
  className?: string;
  label?: string;
};

export function BronButton({ className = "", label = "Bron et" }: Props) {
  const href = getWhatsAppBronLink();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-red-500 to-red-700 px-8 py-3.5 text-base font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/50 ring-2 ring-red-400/30 ${className}`}
      animate={{
        scale: [1, 1.04, 1],
        boxShadow: [
          "0 10px 40px -10px rgba(220,38,38,0.6)",
          "0 12px 48px -8px rgba(248,113,113,0.75)",
          "0 10px 40px -10px rgba(220,38,38,0.6)",
        ],
      }}
      transition={{
        duration: 2.2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {label}
    </motion.a>
  );
}
