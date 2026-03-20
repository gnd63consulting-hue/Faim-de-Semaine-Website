import { type ReactNode } from "react";

interface Pillar {
  title: string;
  description: string;
  cta: string;
  icon: ReactNode;
}

const PILLARS: Pillar[] = [
  {
    title: "Le Brunch",
    description:
      "Notre carte signature évolue au fil des saisons, privilégiant le goût et le frais.",
    cta: "Voir la carte",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 3l7.07 16.97L12 15l5 5 2-2-5-5 4.97-1.93L3 3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 3l-2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M3 15l6-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Le Brunch Art",
    description:
      "L'atelier créatif unique à Paris. Peignez votre toile tout en dégustant nos douceurs.",
    cta: "Découvrir l'atelier",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.24-.26-.37-.6-.37-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.97-4.48-9-10-9z" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="7.5" cy="11.5" r="1.5" fill="currentColor" />
        <circle cx="10.5" cy="7.5" r="1.5" fill="currentColor" />
        <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor" />
        <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Les Événements",
    description:
      "Anniversaire, EVF ou Team Building. Privatisez notre écrin pour vos moments précieux.",
    cta: "Voir l'agenda",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="7" y="14" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
];

function ImagePlaceholder() {
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-ceramic bg-surface-container-lowest shadow-ambient">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-cocoa-mocha/10"
        aria-hidden="true"
      >
        <rect x="4" y="6" width="32" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 28l8-6 6 4 8-8 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function ConceptPillars() {
  return (
    <section className="bg-surface-container-low px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="text-center">
          <p
            className="font-label font-medium uppercase tracking-[0.18em] text-cherry-coulis"
            style={{ fontSize: "0.65rem" }}
          >
            L&apos;univers
          </p>
          <h2 className="mt-4 font-heading text-2xl italic tracking-[-0.01em] text-cocoa-mocha md:text-[2rem]">
            Trois façons de savourer
          </h2>
        </div>

        {/* 3 pillars grid */}
        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="text-center">
              <ImagePlaceholder />

              {/* Icon */}
              <div className="mt-6 flex justify-center text-cherry-coulis md:mt-8">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="mt-3 font-heading text-lg italic text-cocoa-mocha md:text-xl">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="mx-auto mt-3 max-w-[260px] font-body text-[0.8rem] leading-relaxed text-cocoa-mocha/55">
                {pillar.description}
              </p>

              {/* CTA link */}
              <a
                href="#"
                className="mt-5 inline-block font-label text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-cherry-coulis transition-colors hover:text-primary"
              >
                {pillar.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
