const PILLARS = [
  {
    title: "Le Brunch",
    description:
      "Une cuisine créative et de saison, pensée pour éveiller les papilles dès le matin.",
  },
  {
    title: "Le Brunch Art",
    description:
      "Un atelier peinture guidé, intégré à l'expérience brunch. Aucun talent requis.",
  },
  {
    title: "Les Événements",
    description:
      "Privatisations, team buildings, anniversaires — des formats sur mesure.",
  },
] as const;

function ImagePlaceholder() {
  return (
    <div className="flex aspect-square w-full items-center justify-center rounded-ceramic bg-surface-container-lowest">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-cocoa-mocha/10"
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
  );
}

export default function ConceptPillars() {
  return (
    <section className="bg-surface-container-low px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="text-center">
          <p
            className="font-label uppercase tracking-[0.18em] text-rose-jam"
            style={{ fontSize: "0.65rem" }}
          >
            Nos univers
          </p>
          <h2 className="mt-4 font-heading text-2xl tracking-[-0.01em] text-cocoa-mocha md:text-3xl">
            Trois façons de savourer
          </h2>
        </div>

        {/* 3 pillars grid */}
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="text-center">
              <ImagePlaceholder />
              <h3 className="mt-6 font-heading text-lg italic text-cocoa-mocha md:mt-8 md:text-xl">
                {pillar.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-cocoa-mocha/60">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
