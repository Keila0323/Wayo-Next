"use client";
import { motion } from "framer-motion";

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById("planner-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl w-full"
      >
        {/* Region badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
          style={{
            background: "rgba(0,0,0,0.32)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.35)",
          }}
        >
          <span className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase text-white/90">
            Caribbean · Latin America
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair font-bold text-white leading-none tracking-tight mb-6"
          style={{
            fontSize: "clamp(4rem, 12vw, 7rem)",
            textShadow: "0 4px 32px rgba(0,0,0,0.35)",
          }}
        >
          Wayo
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-white/85 font-light tracking-widest uppercase mb-12"
          style={{
            fontSize: "clamp(0.85rem, 2vw, 1.05rem)",
            letterSpacing: "0.25em",
            textShadow: "0 2px 12px rgba(0,0,0,0.5)",
          }}
        >
          Plan less. Experience more.
        </motion.p>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          onClick={scrollToForm}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-[1rem] text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: "var(--teal)",
            boxShadow: "0 8px 32px rgba(59,191,191,0.5)",
            letterSpacing: "0.02em",
          }}
        >
          Plan Your Trip
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </motion.button>
      </motion.div>

      {/* Bottom fade into form */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.55))" }}
      />
    </section>
  );
}
