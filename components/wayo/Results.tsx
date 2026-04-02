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
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      className="relative z-10 w-full flex flex-col items-center px-5 pb-24"
    >
      <div className="w-full" style={{ maxWidth: "860px" }}>

        {/* Destination header */}
        <div className="text-center mb-10 pt-4">
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
              fontWeight: 700,
              color: "#fff",
              textShadow: "0 2px 16px rgba(0,0,0,0.4)",
              marginBottom: "10px",
            }}
          >
            {data.city || (payload.city as string)}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem" }}>
            {payload.group_type as string} · {payload.budget as string} · {payload.check_in as string} → {payload.check_out as string}
          </p>
        </div>

        {/* Weather */}
        <WeatherStrip weather={(data.weather || []) as { day: string; icon: string; temp: number }[]} />

        {/* Category tabs */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
          {(Object.entries(CATEGORY_CONFIG) as [CategoryKey, typeof CATEGORY_CONFIG[CategoryKey]][]).map(([key, cat]) => (
            <button
              key={key}
              className={`cat-tab ${activeCat === key ? "active" : ""}`}
              onClick={() => {
                setActiveCat(key);
                setActiveSub(CATEGORY_CONFIG[key].subcategories[0].key);
              }}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Subcategory tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "24px", flexWrap: "wrap" }}>
          {catConfig.subcategories.map(s => (
            <button
              key={s.key}
              className={`sub-tab ${activeSub === s.key ? "active" : ""}`}
              onClick={() => setActiveSub(s.key)}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>

        {/* Carousel */}
        <div style={{ marginBottom: "32px" }}>
          <Carousel items={items as Parameters<typeof Carousel>[0]["items"]} />
        </div>

        {/* Transport */}
        {transport.options && (
          <div
            style={{
              background: "linear-gradient(135deg, var(--teal), var(--teal-dark))",
              borderRadius: "20px",
              padding: "28px 32px",
              marginBottom: "20px",
              color: "#fff",
            }}
          >
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", opacity: 0.85, marginBottom: "14px" }}>
              🚗 Getting Around {data.city || (payload.city as string)}
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "14px" }}>
              {transport.options.map((o: string, i: number) => (
                <span key={i} style={{ background: "rgba(255,255,255,0.18)", borderRadius: "100px", padding: "6px 14px", fontSize: "0.82rem", fontWeight: 500 }}>
                  {o}
                </span>
              ))}
            </div>
            {transport.tip && (
              <p style={{ fontSize: "0.875rem", opacity: 0.82, fontStyle: "italic" }}>💡 {transport.tip}</p>
            )}
          </div>
        )}

        {/* Tips */}
        {data.tips?.length ? (
          <div
            style={{
              background: "linear-gradient(135deg, #FFF8F0, #FDF6EE)",
              border: "1px solid #F0E0C0",
              borderRadius: "20px",
              padding: "28px 32px",
            }}
          >
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", color: "var(--earth)", marginBottom: "18px" }}>
              ✦ Local Tips for {data.city || (payload.city as string)}
            </h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {data.tips.map((tip, i) => (
                <li key={i} style={{ display: "flex", gap: "10px", fontSize: "0.9rem", color: "var(--text-mid)", lineHeight: 1.65 }}>
                  <span style={{ color: "var(--sand)", fontSize: "0.65rem", marginTop: "5px", flexShrink: 0 }}>✦</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

      </div>
    </motion.div>
  );
}
