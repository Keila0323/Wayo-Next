"use client";

interface WeatherDay {
  day: string;
  icon: string;
  temp: number;
}

export default function WeatherStrip({ weather }: { weather: WeatherDay[] }) {
  if (!weather?.length) return null;
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 mb-6 scrollbar-none" style={{ scrollbarWidth: "none" }}>
      {weather.map((w, i) => (
        <div key={i} className="flex-shrink-0 flex flex-col items-center gap-1 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] shadow-sm">
          <span className="text-xl">{w.icon}</span>
          <span className="text-[0.7rem] font-semibold text-[#5A5A5A] uppercase tracking-wide">{w.day.split(",")[0]}</span>
          <span className="text-[0.88rem] font-bold text-[#2C2C2C]">{w.temp}°F</span>
        </div>
      ))}
    </div>
  );
}
