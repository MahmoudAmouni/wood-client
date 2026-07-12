import Image from "next/image";
import Link from "next/link";
import type { Hero as HeroType } from "@/lib/types";

interface HeroProps {
  hero: HeroType | null;
}

export function Hero({ hero }: HeroProps) {
  if (!hero) {
    return (
      <section className="flex h-[60vh] items-center justify-center bg-wood-100 text-center text-ink-400">
        Hero content coming soon.
      </section>
    );
  }

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden md:min-h-[640px]">
      <Image
        src={hero.imageUrl}
        alt={hero.title}
        fill
        priority
        sizes="100vw"
        className="scale-105 object-cover"
        style={{ animation: "hero-zoom 18s ease-out both" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/45 to-ink-900/80" />

      <div
        className="relative mx-auto w-full max-w-6xl px-4 text-cream-50 sm:px-6"
        style={{ animation: "var(--animate-fade-in-up)" }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/30 bg-cream-50/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cream-50/90 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
          Est. Since Generations
        </span>
        <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-4 max-w-lg text-base text-cream-100 sm:text-lg">{hero.subtitle}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={hero.ctaLink}
            className="group inline-flex items-center gap-2 rounded-md bg-ember-500 px-6 py-3 text-sm font-medium text-cream-50 shadow-lg transition hover:-translate-y-0.5 hover:bg-ember-600 hover:shadow-xl"
          >
            {hero.ctaText}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-md border border-cream-50/30 px-6 py-3 text-sm font-medium text-cream-50 backdrop-blur transition hover:bg-cream-50/10"
          >
            Our story
          </a>
        </div>

        <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-cream-50/15 pt-6 text-cream-100">
          <div>
            <div className="font-display text-2xl text-cream-50">40+</div>
            <div className="text-xs uppercase tracking-wide text-cream-100/70">years crafting</div>
          </div>
          <div>
            <div className="font-display text-2xl text-cream-50">1200+</div>
            <div className="text-xs uppercase tracking-wide text-cream-100/70">pieces built</div>
          </div>
          <div>
            <div className="font-display text-2xl text-cream-50">100%</div>
            <div className="text-xs uppercase tracking-wide text-cream-100/70">FSC-sourced</div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-50/60"
        style={{ animation: "var(--animate-float)" }}
        aria-hidden="true"
      >
        <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
          <rect x="1" y="1" width="18" height="26" rx="9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="9" r="2" fill="currentColor" />
        </svg>
      </div>

      <style>{`
        @keyframes hero-zoom {
          from { transform: scale(1.12); }
          to { transform: scale(1.02); }
        }
      `}</style>
    </section>
  );
}
