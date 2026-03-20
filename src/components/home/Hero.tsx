"use client";

import { useState } from "react";

const PILLS = [
  "Je viens pour bruncher",
  "Je viens pour le brunch Art",
  "Je viens pour un événement",
] as const;

export default function Hero() {
  const [activePill, setActivePill] = useState(0);

  return (
    <section className="bg-surface px-5 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12">
      <div className="mx-auto max-w-7xl md:flex md:items-center md:gap-12">
        {/* Left column: text content */}
        <div className="md:flex-1">
          {/* Headline */}
          <h1 className="font-heading text-[2.6rem] leading-[1.05] tracking-[-0.02em] md:text-[3.8rem]">
            <span className="text-cocoa-mocha">
              Le brunch
              <br />
              qui se vit.
            </span>
            <br />
            <em className="font-heading italic text-cherry-coulis">
              Le brunch
              <br />
              qui se peint.
            </em>
          </h1>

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

          {/* CTA buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <button
              type="button"
              className="rounded-ceramic bg-primary px-6 py-3.5 font-label text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-white shadow-ambient transition-transform active:scale-[0.98]"
            >
              Réserver
            </button>
            <button
              type="button"
              className="rounded-ceramic border border-outline-variant bg-transparent px-6 py-3.5 font-label text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-cocoa-mocha transition-transform active:scale-[0.98] hover:border-cocoa-mocha/30"
            >
              Voir la carte
            </button>
          </div>
        </div>

        {/* Right column: image placeholder */}
        <div className="mt-8 md:mt-0 md:flex-1">
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-ceramic bg-surface-container-low md:aspect-square">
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
      </div>
    </section>
  );
}
