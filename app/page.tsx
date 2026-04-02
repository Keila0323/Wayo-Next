"use client";
import { useState, useRef } from "react";
import Hero from "@/components/wayo/Hero";
import PlannerForm from "@/components/wayo/PlannerForm";
import Results from "@/components/wayo/Results";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "https://wayo-zdgf.onrender.com";

export default function Home() {
  const [loading, setLoading]   = useState(false);
  const [results, setResults]   = useState<Record<string, unknown> | null>(null);
  const [payload, setPayload]   = useState<Record<string, unknown>>({});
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
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Fixed background — sits behind everything */}
      <div className="bg-palm" />

      {/* Page content */}
      <main className="relative z-10 min-h-screen flex flex-col">
        <Hero />
        <PlannerForm onSubmit={handleSubmit} loading={loading} />

        {/* Loading spinner */}
        {loading && (
          <div className="flex flex-col items-center py-20 gap-4 z-10">
            <div
              className="w-12 h-12 rounded-full animate-spin"
              style={{ border: "4px solid rgba(255,255,255,0.2)", borderTopColor: "var(--teal)" }}
            />
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", fontWeight: 500 }}>
              Finding your spots...
            </p>
          </div>
        )}

        {/* Results */}
        {results && (
          <div ref={resultsRef} className="z-10">
            <Results
              data={results as Parameters<typeof Results>[0]["data"]}
              payload={payload}
            />
          </div>
        )}

        {/* Footer */}
        <footer
          className="mt-auto z-10 text-center py-8"
          style={{
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.55)",
            fontSize: "0.875rem",
          }}
        >
          Made with ♥ for Latin America &amp; the Caribbean ·{" "}
          <span style={{ color: "var(--sand)", fontWeight: 600 }}>Wayo</span>
        </footer>
      </main>
    </>
  );
}
