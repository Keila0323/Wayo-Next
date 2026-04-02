"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const CITIES: Record<string, string[]> = {
  "Dominican Republic": ["Santo Domingo","Punta Cana","Santiago","Puerto Plata","Samaná","La Romana"],
  "Puerto Rico":        ["San Juan","Ponce","Rincón","Vieques","Culebra"],
  "Colombia":           ["Cartagena","Medellín","Bogotá","Santa Marta","Cali"],
  "Mexico":             ["Mexico City","Cancún","Tulum","Oaxaca","Puerto Vallarta","Playa del Carmen"],
};

const VIBES = [
  { label: "🏖️ Beach & Sun",       value: "beach" },
  { label: "🍽️ Foodie",            value: "foodie" },
  { label: "🎉 Nightlife",          value: "nightlife" },
  { label: "🏛️ Culture & History", value: "culture" },
  { label: "🌿 Nature",             value: "nature" },
  { label: "💆 Relaxation",         value: "relaxation" },
  { label: "🧗 Adventure",          value: "adventure" },
  { label: "🛍️ Shopping",          value: "shopping" },
];

interface Props {
  onSubmit: (data: Record<string, unknown>) => void;
  loading: boolean;
}

export default function PlannerForm({ onSubmit, loading }: Props) {
  const [destination, setDestination] = useState("");
  const [city, setCity]               = useState("");
  const [checkIn, setCheckIn]         = useState("");
  const [checkOut, setCheckOut]       = useState("");
  const [groupType, setGroupType]     = useState("");
  const [budget, setBudget]           = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [vibes, setVibes]             = useState<string[]>([]);

  const today  = new Date().toISOString().split("T")[0];
  const cities = destination ? CITIES[destination] || [] : [];

  const toggleVibe = (v: string) =>
    setVibes(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !city || !checkIn || !checkOut || !groupType || !budget) {
      alert("Please fill in all required fields.");
      return;
    }
    if (checkIn >= checkOut) {
      alert("Check-out must be after check-in.");
      return;
    }
    onSubmit({ destination, city, check_in: checkIn, check_out: checkOut, group_type: groupType, budget, accommodation, vibes });
  };

  return (
    <section id="planner-form" className="relative z-10 w-full flex justify-center px-5 pb-20" style={{ marginTop: "-56px" }}>
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card w-full max-w-[780px] px-10 py-12"
        style={{ maxWidth: "780px" }}
      >
        {/* Form heading */}
        <div className="mb-10">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", fontWeight: 700, color: "var(--text-dark)", marginBottom: "8px" }}>
            Where are you headed?
          </h2>
          <p style={{ fontSize: "0.975rem", color: "var(--text-mid)", fontWeight: 400 }}>
            Tell us about your trip and we'll find the best local spots for you.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Row 1 — Country + City */}
          <div className="grid grid-cols-2 gap-6 mb-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                Country
              </label>
              <select
                className="wayo-input"
                value={destination}
                onChange={e => { setDestination(e.target.value); setCity(""); }}
              >
                <option value="">Select country</option>
                {Object.keys(CITIES).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                City
              </label>
              <select className="wayo-input" value={city} onChange={e => setCity(e.target.value)} disabled={!destination}>
                <option value="">Select city</option>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>

          {/* Row 2 — Dates */}
          <div className="grid grid-cols-2 gap-6 mb-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                Check-in
              </label>
              <input
                type="date"
                className="wayo-input"
                min={today}
                value={checkIn}
                onChange={e => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut(""); }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                Check-out
              </label>
              <input type="date" className="wayo-input" min={checkIn || today} value={checkOut} onChange={e => setCheckOut(e.target.value)} />
            </div>
          </div>

          {/* Row 3 — Group + Budget */}
          <div className="grid grid-cols-2 gap-6 mb-6" style={{ gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                Who&apos;s going?
              </label>
              <select className="wayo-input" value={groupType} onChange={e => setGroupType(e.target.value)}>
                <option value="">Select</option>
                <option>Solo</option>
                <option>Couple</option>
                <option>Friends</option>
                <option>Family</option>
                <option>Group</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
                Budget
              </label>
              <select className="wayo-input" value={budget} onChange={e => setBudget(e.target.value)}>
                <option value="">Select</option>
                <option>Budget ($)</option>
                <option>Moderate ($$)</option>
                <option>Luxury ($$$)</option>
              </select>
            </div>
          </div>

          {/* Accommodation */}
          <div className="mb-8">
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "8px" }}>
              Accommodation <span style={{ textTransform: "none", fontWeight: 400, fontSize: "0.75rem" }}>(optional)</span>
            </label>
            <input
              type="text"
              className="wayo-input"
              placeholder="e.g. Hard Rock Hotel, Airbnb in Zona Colonial..."
              value={accommodation}
              onChange={e => setAccommodation(e.target.value)}
            />
          </div>

          {/* Vibes */}
          <div className="mb-10">
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "var(--text-light)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>
              Your vibe
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {VIBES.map(v => (
                <button
                  key={v.value}
                  type="button"
                  onClick={() => toggleVibe(v.value)}
                  className={`vibe-chip ${vibes.includes(v.value) ? "active" : ""}`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Finding your spots..." : "Explore This Destination ✦"}
          </button>

        </form>
      </motion.div>
    </section>
  );
}
