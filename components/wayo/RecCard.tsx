"use client";
import { motion } from "framer-motion";

interface Rec {
  name: string;
  subcategory?: string;
  address?: string;
  description?: string;
  vibe?: string;
  cost?: string;
  transport?: string;
}

export default function RecCard({ item, index }: { item: Rec; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="carousel-card flex-shrink-0 w-[290px] max-sm:w-[260px] bg-white/96 backdrop-blur-lg rounded-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 flex flex-col gap-2.5 p-5"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-playfair text-[1.05rem] font-bold text-[#2C2C2C] leading-snug">{item.name}</h3>
          {item.subcategory && (
            <span className="text-[0.72rem] font-semibold uppercase tracking-wide text-teal mt-0.5 block">{item.subcategory}</span>
          )}
        </div>
        {item.cost && (
          <span className="flex-shrink-0 text-[0.85rem] font-bold text-earth bg-sand-light px-2.5 py-0.5 rounded-full border border-[#E8D8B8]">{item.cost}</span>
        )}
      </div>

      {/* Address */}
      {item.address && (
        <div className="flex items-start gap-1.5 text-[0.73rem] text-[#8A8A8A] leading-snug">
          <svg className="w-3 h-3 flex-shrink-0 mt-0.5 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span>{item.address}</span>
        </div>
      )}

      {/* Description */}
      {item.description && (
        <p className="text-[0.875rem] text-[#5A5A5A] leading-relaxed flex-1">{item.description}</p>
      )}

      {/* Footer */}
      <div className="flex flex-col gap-1.5 pt-2 border-t border-[#F0F0F0] mt-auto">
        {item.vibe && (
          <span className="text-[0.75rem] font-semibold text-sand uppercase tracking-wide">✦ {item.vibe}</span>
        )}
        {item.transport && (
          <span className="text-[0.75rem] text-[#8A8A8A]">🚗 {item.transport}</span>
        )}
      </div>
    </motion.div>
  );
}
