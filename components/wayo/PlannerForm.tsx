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
  { label: "🏖️ Beach & Sun", value: "beach" },
  { label: "🍽️ Foodie", value: "foodie" },
  { label: "🎉 Nightlife", value: "nightlife" },
  { label: "🏛️ Culture & History", value: "culture" },
  { label: "🌿 Nature & Outdoors", value: "nature" },
  { label: "💆 Relaxation", value: "relaxation" },
  { label: "🧗 Adventure", value: "adventure" },
  { label: "🛍️ Shopping", value: "shopping" },
];

interface Props {
  onSubmit: (data: Record<string, unknown>) => void;
  loading: boolean;
}

export default function PlannerForm({ onSubmit, loading }: Props) {
  const [destination, setDestination] = useState("");
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [groupType, setGroupType] = useState("");
  const [budget, setBudget] = useState("");
  const [accommodation, setAccommodation] = useState("");
  const [vibes, setVibes] = useState<string[]>([]);

  const today = new Date().toISOString().split("T")[0];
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

  const selectClass = "w-full px-3.5 py-3 rounded-[10px] border border-[#E5E5E5] bg-[#FDF6EE] text-[#2C2C2C] text-[0.95rem] font-inter focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/10 focus:bg-white transition-all appearance-none";
  const labelClass = "block text-[0.78rem] font-semibold text-[#5A5A5A] uppercase tracking-wide mb-1.5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
      className="relative z-10 max-w-[820px] mx-auto -mt-14 px-5 pb-16"
    >
      <div className="bg-white/97 backdrop-blur-xl rounded-card shadow-glass px-10 py-10">
        <h2 className="font-playfair text-[1.6rem] text-[#2C2C2C] mb-1">Where are you headed?</h2>
        <p className="text-[#5A5A5A] text-[0.95rem] mb-8">Tell us about your trip and we'll find the best local spots.</p>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">

            {/* Destination */}
            <div>
              <label className={labelClass}>Country</label>
              <select className={selectClass} value={destination} onChange={e => { setDestination(e.target.value); setCity(""); }}>
                <option value="">Select country</option>
                {Object.keys(CITIES).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* City */}
            <div>
              <label className={labelClass}>City</label>
              <select className={selectClass} value={city} onChange={e => setCity(e.target.value)} disabled={!destination}>
                <option value="">Select city</option>
                {cities.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            {/* Check-in */}
            <div>
              <label className={labelClass}>Check-in</label>
              <input type="date" className={selectClass} min={today} value={checkIn}
                onChange={e => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut(""); }} />
            </div>

            {/* Check-out */}
            <div>
              <label className={labelClass}>Check-out</label>
              <input type="date" className={selectClass} min={checkIn || today} value={checkOut} onChange={e => setCheckOut(e.target.value)} />
            </div>

            {/* Group type */}
            <div>
              <label className={labelClass}>Who's going?</label>
              <select className={selectClass} value={groupType} onChange={e => setGroupType(e.target.value)}>
                <option value="">Select</option>
                <option>Solo</option>
                <option>Couple</option>
                <option>Friends</option>
                <option>Family</option>
                <option>Group</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className={labelClass}>Budget</label>
              <select className={selectClass} value={budget} onChange={e => setBudget(e.target.value)}>
                <option value="">Select</option>
                <option>Budget ($)</option>
                <option>Moderate ($$)</option>
                <option>Luxury ($$$)</option>
              </select>
            </div>

            {/* Accommodation */}
            <div className="col-span-2 max-sm:col-span-1">
              <label className={labelClass}>Accommodation (optional)</label>
              <input type="text" placeholder="e.g. Hard Rock Hotel, Airbnb in Zona Colonial..." className={selectClass} value={accommodation} onChange={e => setAccommodation(e.target.value)} />
            </div>

            {/* Vibes */}
            <div className="col-span-2 max-sm:col-span-1">
              <label className={labelClass}>Your vibe</label>
              <div className="flex flex-wrap gap-2.5 mt-1">
                {VIBES.map(v => (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => toggleVibe(v.value)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.88rem] font-medium border transition-all select-none cursor-pointer
                      ${vibes.includes(v.value)
                        ? "bg-teal border-teal text-white"
                        : "bg-[#FDF6EE] border-[#E5E5E5] text-[#5A5A5A] hover:border-teal hover:text-teal"
                      }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-8 py-4 bg-teal hover:bg-teal-dark disabled:bg-gray-300 text-white font-bold text-[1rem] tracking-wide rounded-[10px] transition-all active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? "Finding your spots..." : "Explore This Destination ✦"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
