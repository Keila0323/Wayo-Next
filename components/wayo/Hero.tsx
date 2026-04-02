"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pb-20 z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-block bg-black/35 backdrop-blur-md border border-white/40 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6"
        >
          Caribbean · Latin America
        </motion.div>

        {/* Title */}
        <h1 className="font-playfair text-[clamp(3.5rem,10vw,6rem)] font-bold text-white leading-none tracking-tight mb-4 drop-shadow-[0_2px_20px_rgba(0,0,0,0.3)]">
          Wayo
        </h1>

        {/* Tagline */}
        <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-white/90 font-light tracking-wide mb-10 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
          Plan less. Experience more.
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/80 text-[0.7rem] font-semibold tracking-widest uppercase"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Plan Your Trip</span>
        <svg className="w-5 h-5 stroke-white/70" viewBox="0 0 24 24" fill="none" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </section>
  );
}
