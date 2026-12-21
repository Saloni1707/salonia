"use client";

import { useEffect, useState } from "react";

export default function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visits", { method: "POST", cache: "no-store" })
      .then((response) => response.json())
      .then((data: { visits?: number }) => {
        if (typeof data.visits === "number") setVisits(data.visits);
      })
      .catch(() => setVisits(null));
  }, []);

  return (
    <div aria-label={visits === null ? "Visit counter loading" : `${visits} site visits`} title="Hover to see site visits" className="group fixed bottom-4 right-4 z-40 flex items-center gap-2 text-xs">
      <svg viewBox="0 0 32 20" aria-hidden="true" className="h-4 w-6 overflow-visible">
        <path d="M2 10S7 2 16 2s14 8 14 8-5 8-14 8S2 10 2 10Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <g className="visitor-eye-look">
          <circle cx="16" cy="10" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="16" cy="10" r="1.8" fill="currentColor" />
        </g>
      </svg>
      <span aria-hidden="true" className="w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:w-auto group-hover:opacity-100 group-focus-within:w-auto group-focus-within:opacity-100 tabular-nums">
        {visits ?? "…"} visits
      </span>
    </div>
  );
}
