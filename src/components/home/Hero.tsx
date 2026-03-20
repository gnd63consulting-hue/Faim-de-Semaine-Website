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
    <section className="bg-surface px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-7xl md:flex md:items-start md:gap-16">
        {/* ── Left column ── */}
        <div className="md:flex-1">
          {/* Kicker */}
          <p className="font-label text-[0.65rem] font-medium uppercase tracking-[0.18em] text-rose-jam">
            Le premier brunch &amp; paint de Paris
          </p>

          {/* Headline — lots of breathing room */}
          <h1 className="mt-8 font-heading text-[2.8rem] leading-[1.02] tracking-[-0.02em] md:mt-10 md:text-[4.2rem]">
            <span className="text-cocoa-mocha">
              Le brunch
              <br />
              qui&nbsp;se&nbsp;vit.
            </span>
            <br />
            <em className="font-heading italic text-cherry-coulis not-italic">
              Le brunch
              <br />
              qui&nbsp;se&nbsp;peint.
            </em>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-[340px] font-body text-[0.88rem] leading-relaxed text-cocoa-mocha/65 md:mt-10">
            Un moment unique où gastronomie créative et expression artistique se
            rencontrent autour d'une table.
          </p>

          {/* Pill selector */}
          <div className="mt-8 flex flex-wrap gap-2.5 md:mt-10">
            {PILLS.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setActivePill(i)}
                className={`rounded-pill border px-4 py-2.5 font-label text-[0.6rem] font-medium uppercase tracking-[0.08em] transition-all active:scale-[0.98] ${
                  activePill === i
                    ? "border-primary bg-primary text-white"
                    : "border-outline-variant bg-transparent text-cocoa-mocha hover:border-cocoa-mocha/30"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* CTA row */}
          <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
            <button
              type="button"
              className="rounded-ceramic bg-primary px-7 py-3.5 font-label text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-white shadow-ambient transition-transform active:scale-[0.98]"
            >
              Réserver
            </button>
            <button
              type="button"
              className="rounded-ceramic border border-outline-variant bg-transparent px-7 py-3.5 font-label text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-cocoa-mocha transition-transform hover:border-cocoa-mocha/30 active:scale-[0.98]"
            >
              Voir la carte
            </button>
          </div>
        </div>

        {/* ── Right column: image placeholder ── */}
        <div className="mt-10 md:mt-0 md:flex-1">
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-ceramic bg-surface-container-low md:aspect-[3/4]">
            <svg
              width="48"
              height="48"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-cocoa-mocha/15"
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
