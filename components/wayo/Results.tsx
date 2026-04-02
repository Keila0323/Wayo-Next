"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import WeatherStrip from "./WeatherStrip";
import Carousel from "./Carousel";

const CATEGORY_CONFIG = {
  gastronomy: {
    label: "Gastronomy", icon: "🍽️",
    subcategories: [
      { key: "food",        label: "Food",        icon: "🌮" },
      { key: "drinks",      label: "Drinks",      icon: "🥤" },
      { key: "bars",        label: "Bars",        icon: "🍹" },
      { key: "restaurants", label: "Restaurants", icon: "🍴" },
    ],
  },
  activities: {
    label: "Activities & Destinations", icon: "🌴",
    subcategories: [
      { key: "activities",  label: "Activities",  icon: "🧗" },
      { key: "beaches",     label: "Beaches",     icon: "🏖️" },
      { key: "landmarks",   label: "Landmarks",   icon: "🏛️" },
      { key: "experiences", label: "Experiences", icon: "✨" },
    ],
  },
} as const;

type CategoryKey = keyof typeof CATEGORY_CONFIG;

interface TransportData { options?: string[]; tip?: string; }
interface ResultsData {
  city?: string;
  destination?: string;
  group_type?: string;
  budget?: string;
  check_in?: string;
  check_out?: string;
  weather?: unknown[];
  transport?: TransportData;
  tips?: string[];
  gastronomy?: Record<string, unknown[]>;
  activities?: Record<string, unknown[]>;
}

export default function Results({ data, payload }: { data: ResultsData; payload: Record<string, unknown> }) {
  const [activeCat, setActiveCat] = useState<CategoryKey>("gastronomy");
  const [activeSub, setActiveSub] = useState("food");

  const catConfig = CATEGORY_CONFIG[activeCat];
  const items = ((data[activeCat] as Record<string, unknown[]>) || {})[activeSub] || [];
  const transport = data.transport || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 max-w-[860px] mx-auto px-5 pb-24"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="font-playfair text-[2rem] font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] mb-2">
          {data.city || (payload.city as string)}
        </h2>
        <p className="text-white/80 text-[0.95rem] drop-shadow">
          {payload.group_type as string} · {payload.budget as string} · {payload.check_in as string} → {payload.check_out as string}
        </p>
      </div>

      {/* Weather */}
      <WeatherStrip weather={(data.weather || []) as { day: string; icon: string; temp: number }[]} />

      {/* Category tabs */}
      <div className="flex gap-3 mb-4 flex-wrap">
        {(Object.entries(CATEGORY_CONFIG) as [CategoryKey, typeof CATEGORY_CONFIG[CategoryKey]][]).map(([key, cat]) => (
          <button
            key={key}
            onClick={() => {
              setActiveCat(key);
              setActiveSub(CATEGORY_CONFIG[key].subcategories[0].key);
            }}
            className={`px-6 py-3 rounded-full text-[0.95rem] font-semibold border-2 backdrop-blur-md transition-all
              ${activeCat === key
                ? "bg-teal border-teal text-white shadow-teal"
                : "bg-white/15 border-white/60 text-white hover:bg-white/25 hover:border-white/80"}`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Subcategory tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {catConfig.subcategories.map(s => (
          <button
            key={s.key}
            onClick={() => setActiveSub(s.key)}
            className={`px-4 py-2 rounded-full text-[0.85rem] font-medium border backdrop-blur-md transition-all
              ${activeSub === s.key
                ? "bg-sand border-sand text-white shadow-sand"
                : "bg-white/10 border-white/40 text-white/85 hover:bg-white/20 hover:text-white"}`}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {/* Cards carousel */}
      <div className="mb-8">
        <Carousel items={items as Parameters<typeof Carousel>[0]["items"]} />
      </div>

      {/* Transport */}
      {transport.options && (
        <div className="bg-gradient-to-br from-teal to-teal-dark rounded-card p-6 mb-6 text-white">
          <h3 className="text-[0.9rem] font-bold uppercase tracking-wider mb-3 opacity-90">
            🚗 Getting Around {data.city || (payload.city as string)}
          </h3>
          <div className="flex flex-wrap gap-2 mb-3">
            {transport.options.map((o: string, i: number) => (
              <span key={i} className="bg-white/20 rounded-full px-3 py-1 text-[0.82rem] font-medium">{o}</span>
            ))}
          </div>
          {transport.tip && <p className="text-[0.875rem] opacity-85 italic">💡 {transport.tip}</p>}
        </div>
      )}

      {/* Tips */}
      {data.tips?.length ? (
        <div className="bg-gradient-to-br from-[#FFF8F0] to-[#FDF6EE] border border-[#F0E0C0] rounded-card p-7">
          <h3 className="font-playfair text-[1.1rem] text-earth mb-4">
            ✦ Local Tips for {data.city || (payload.city as string)}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {data.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[0.9rem] text-[#5A5A5A] leading-relaxed">
                <span className="text-sand text-[0.7rem] mt-1 flex-shrink-0">✦</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </motion.div>
  );
}
