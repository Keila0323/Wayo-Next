"use client";
import { useState, useRef } from "react";
import Hero from "@/components/wayo/Hero";
import PlannerForm from "@/components/wayo/PlannerForm";
import Results from "@/components/wayo/Results";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "https://wayo-zdgf.onrender.com";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Record<string, unknown> | null>(null);
  const [payload, setPayload] = useState<Record<string, unknown>>({});
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (data: Record<string, unknown>) => {
    setLoading(true);
    setResults(null);
    setPayload(data);

    try {
      const resp = await fetch(`${BACKEND_URL}/api/plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await resp.json();
      setResults(json.itinerary);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen">
      <Hero />
      <PlannerForm onSubmit={handleSubmit} loading={loading} />

      {loading && (
        <div className="relative z-10 text-center py-16">
          <div className="w-12 h-12 border-4 border-white/30 border-t-teal rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white text-[1rem] drop-shadow">Finding your spots...</p>
        </div>
      )}

      {results && (
        <div ref={resultsRef}>
          <Results data={results as Parameters<typeof Results>[0]["data"]} payload={payload} />
        </div>
      )}

      <footer className="relative z-10 bg-earth text-white/70 text-center py-7 text-[0.875rem]">
        Made with ♥ for Latin America & the Caribbean ·{" "}
        <span className="text-sand font-semibold">Wayo</span>
      </footer>
    </main>
  );
}
