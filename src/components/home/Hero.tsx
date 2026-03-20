"use client";

import { useState } from "react";

const PILLS = ["Je veux bruncher", "Brunch Art", "Événements"] as const;

export default function Hero() {
  const [activePill, setActivePill] = useState(0);

  return (
    <section className="bg-surface px-5 pb-10 pt-8">
      <div className="mx-auto max-w-[430px]">
        {/* Kicker */}
        <p className="font-label text-[0.65rem] font-medium uppercase tracking-[0.18em] text-rose-jam">
          Le premier brunch &amp; paint de Paris
        </p>

        {/* Headline */}
        <h1 className="mt-5 font-heading text-[2.6rem] leading-[1.05] tracking-[-0.02em]">
          <span className="text-cocoa-mocha">
            Le brunch qui
            <br />
            se vit.
          </span>
          <br />
          <em className="not-italic font-heading italic text-cherry-coulis">
            Le brunch qui se
            <br />
            peint.
          </em>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-[320px] font-body text-[0.85rem] leading-relaxed text-cocoa-mocha/70">
          Un moment unique où gastronomie créative et expression artistique se
          rencontrent autour d'une table.
        </p>

        {/* Pill selector */}
        <div className="mt-7 flex flex-wrap gap-2">
          {PILLS.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setActivePill(i)}
              className={`rounded-pill border px-4 py-2 font-label text-[0.65rem] font-medium uppercase tracking-[0.08em] transition-all active:scale-[0.98] ${
                activePill === i
                  ? "border-primary bg-primary text-white"
                  : "border-outline-variant bg-transparent text-cocoa-mocha hover:border-cocoa-mocha/30"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          type="button"
          className="mt-6 w-full rounded-ceramic bg-primary px-6 py-3.5 font-label text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-white shadow-ambient transition-transform active:scale-[0.98]"
        >
          Réserver une expérience
        </button>

        {/* Image placeholder */}
        <div className="mt-8 flex aspect-[4/3] w-full items-center justify-center rounded-ceramic bg-surface-container-low">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-cocoa-mocha/20"
            aria-hidden="true"
          >
            <rect
              x="4"
              y="6"
              width="32"
              height="28"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="14" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M4 28l8-6 6 4 8-8 10 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
