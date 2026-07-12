import Image from "next/image";
import Link from "next/link";
import type { Hero as HeroType } from "@/lib/types";

interface HeroProps {
  hero: HeroType | null;
}

// Figma "HOME" hero: dark brown copy panel over a dimmed log-pile backdrop,
// with three floating photos beside it (workshop, staircase, product).
export function Hero({ hero }: HeroProps) {
  if (!hero) {
    return (
      <section className="flex h-[60vh] items-center justify-center bg-espresso-900 text-center text-sand-400">
        Hero content coming soon.
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-espresso-950 px-4 pb-16 pt-10 sm:px-6">
      <Image
        src={hero.imageUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-30"
        style={{ animation: "hero-zoom 20s ease-out both" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-espresso-950/60 via-espresso-950/80 to-espresso-950"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div
          className="panel-espresso relative overflow-hidden rounded-[2rem] border border-terracotta-400/15 p-8 shadow-2xl sm:p-12"
          style={{ animation: "var(--animate-fade-in-up)" }}
        >
          <h1 className="font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-sand-50 sm:text-5xl md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-sand-200/80">
            {hero.subtitle.split(/(?<=from)/).map((chunk, i) =>
              i === 1 ? (
                <span key={i} className="font-semibold text-sand-50">
                  {chunk}
                </span>
              ) : (
                <span key={i}>{chunk}</span>
              ),
            )}
          </p>
          <div className="mt-8">
            <Link
              href={hero.ctaLink}
              className="inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-8 py-3 text-sm font-semibold text-espresso-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-terracotta-400 hover:shadow-terracotta-500/30"
            >
              {hero.ctaText}
            </Link>
          </div>
        </div>

        <div className="relative hidden h-[420px] lg:block" aria-hidden="true">
          <div
            className="absolute right-2 top-0 h-44 w-44 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-float)" }}
          >
            <Image src="/figma/hero-card-1.jpg" alt="" fill sizes="176px" className="object-cover" />
          </div>
          <div
            className="absolute left-0 top-40 h-48 w-48 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-float-slow)", animationDelay: "0.6s" }}
          >
            <Image src="/figma/hero-card-2.jpg" alt="" fill sizes="192px" className="object-cover" />
          </div>
          <div
            className="absolute bottom-0 right-20 h-40 w-40 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-drift)", animationDelay: "1.1s" }}
          >
            <Image src="/figma/hero-card-3.jpg" alt="" fill sizes="160px" className="object-cover" />
          </div>
          <div
            className="absolute -right-6 top-40 h-24 w-24 rounded-full bg-terracotta-500/20 blur-2xl"
            style={{ animation: "var(--animate-glow)" }}
          />
        </div>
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
