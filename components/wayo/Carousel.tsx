"use client";
import { useRef, useEffect, useState } from "react";
import RecCard from "./RecCard";

interface Rec {
  name: string;
  subcategory?: string;
  address?: string;
  description?: string;
  vibe?: string;
  cost?: string;
  transport?: string;
}

export default function Carousel({ items }: { items: Rec[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const SCROLL = 320;

  const checkArrows = () => {
    const t = trackRef.current;
    if (!t) return;
    setAtStart(t.scrollLeft <= 4);
    setAtEnd(t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
  };

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    checkArrows();
    t.addEventListener("scroll", checkArrows, { passive: true });
    return () => t.removeEventListener("scroll", checkArrows);
  }, [items]);

  if (!items?.length) {
    return <p className="text-white/70 text-center py-10">No recommendations for this category yet.</p>;
  }

  const ArrowBtn = ({ dir }: { dir: "left" | "right" }) => (
    <button
      onClick={() => trackRef.current?.scrollBy({ left: dir === "left" ? -SCROLL : SCROLL, behavior: "smooth" })}
      aria-label={`Scroll ${dir}`}
      className={`flex-shrink-0 w-10 h-10 rounded-full bg-white/92 shadow-md flex items-center justify-center text-teal-dark hover:bg-white hover:scale-105 active:scale-95 transition-all duration-150
        ${dir === "left" ? "mr-2" : "ml-2"}
        ${(dir === "left" && atStart) || (dir === "right" && atEnd) ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        {dir === "left"
          ? <polyline points="15 18 9 12 15 6"/>
          : <polyline points="9 18 15 12 9 6"/>}
      </svg>
    </button>
  );

  return (
    <div className="flex items-center">
      <ArrowBtn dir="left" />
      <div ref={trackRef} className="carousel-track flex-1">
        {items.map((item, i) => <RecCard key={i} item={item} index={i} />)}
      </div>
      <ArrowBtn dir="right" />
    </div>
  );
}
