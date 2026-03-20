"use client";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Atelier", href: "#atelier" },
  { label: "L'histoire", href: "#histoire" },
] as const;

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto flex max-w-[430px] items-center justify-between px-5 py-3 md:max-w-6xl md:px-8 md:py-4">
        {/* Left: hamburger + brand */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Menu"
            className="flex h-9 w-9 items-center justify-center rounded-ceramic text-cocoa-mocha transition-colors hover:bg-cocoa-mocha/5 md:hidden"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 5.5h14M3 10h14M3 14.5h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <span className="font-heading text-[1.05rem] italic leading-tight text-cocoa-mocha">
            Faim de semaine
          </span>
        </div>

        {/* Center: desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-[0.7rem] font-medium uppercase tracking-[0.1em] text-cocoa-mocha transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: CTA button */}
        <button
          type="button"
          className="rounded-ceramic bg-primary px-5 py-2 font-label text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-white transition-transform active:scale-[0.98]"
        >
          Réserver
        </button>
      </div>
    </header>
  );
}
