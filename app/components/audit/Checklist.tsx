"use client";

import { useEffect, useState } from "react";
import { scope } from "./scope";

// Animation décorative : les points se cochent un à un, puis la liste recommence.
export default function Checklist() {
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(scope.length);
      return;
    }
    // deux temps de pause une fois la liste complète
    const id = setInterval(() => setDone((d) => (d > scope.length + 1 ? 0 : d + 1)), 900);
    return () => clearInterval(id);
  }, []);

  const count = Math.min(done, scope.length);

  return (
    <div className="rounded-3xl bg-charcoal p-6 text-cream shadow-2xl shadow-charcoal/20 sm:p-7">
      <div className="flex items-baseline justify-between gap-4 border-b border-cream/15 pb-4">
        <p className="font-body text-xs font-semibold uppercase tracking-wider text-cream/60">
          Points vérifiés
        </p>
        <p className="font-display text-2xl font-bold tabular-nums">
          {count}
          <span className="text-cream/40"> / {scope.length}</span>
        </p>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-cream/10">
        <div
          className="h-full rounded-full bg-cream transition-[width] duration-700"
          style={{ width: `${(count / scope.length) * 100}%` }}
        />
      </div>
      <ul className="mt-4 space-y-1">
        {scope.map((s, i) => (
          <li key={s.title} className="flex items-center gap-3 py-1.5 font-body text-sm">
            <span
              aria-hidden="true"
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors duration-500 ${
                i < done
                  ? "border-cream bg-cream text-charcoal"
                  : i === done
                    ? "border-cream motion-safe:animate-pulse"
                    : "border-cream/25"
              }`}
            >
              {i < done ? "✓" : ""}
            </span>
            <span className={`transition-colors duration-500 ${i <= done ? "text-cream" : "text-cream/45"}`}>
              {s.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
