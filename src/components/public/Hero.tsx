import Image from "next/image";
import Link from "next/link";
import type { Hero as HeroType, Product } from "@/lib/types";

interface HeroProps {
  hero: HeroType | null;
  products?: Product[];
}

// The Figma hero clusters three rounded product photos beside the copy panel.
// We pull real cover images from products, falling back to the hero image so
// the composition never collapses when the catalog is empty.
function pickCards(hero: HeroType, products: Product[]): string[] {
  const fromProducts = products
    .map((product) => product.images[0]?.url)
    .filter((url): url is string => Boolean(url));
  const pool = [...fromProducts, hero.imageUrl];
  return [0, 1, 2].map((i) => pool[i % pool.length] ?? hero.imageUrl);
}

export function Hero({ hero, products = [] }: HeroProps) {
  if (!hero) {
    return (
      <section className="flex h-[60vh] items-center justify-center bg-espresso-900 text-center text-sand-400">
        Hero content coming soon.
      </section>
    );
  }

  const cards = pickCards(hero, products);

  return (
    <section className="relative overflow-hidden bg-espresso-950 px-4 pb-16 pt-10 sm:px-6">
      {/* Timber backdrop, dimmed into the espresso page. */}
      <Image
        src={hero.imageUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-25"
        style={{ animation: "hero-zoom 20s ease-out both" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-espresso-950/70 via-espresso-950/85 to-espresso-950"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy panel */}
        <div
          className="panel-espresso relative overflow-hidden rounded-[2rem] border border-terracotta-400/15 p-8 shadow-2xl sm:p-12"
          style={{ animation: "var(--animate-fade-in-up)" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta-400/30 bg-terracotta-400/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-terracotta-300">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta-400" />
            Crafted since generations
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-tight text-sand-50 sm:text-5xl md:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-sand-200/80">
            {hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero.ctaLink}
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-7 py-3 text-sm font-semibold text-espresso-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-terracotta-400 hover:shadow-terracotta-500/30"
            >
              {hero.ctaText}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-sand-200/25 px-6 py-3 text-sm font-medium text-sand-100 transition hover:border-terracotta-400/50 hover:text-terracotta-300"
            >
              Our story
            </a>
          </div>

          <div className="mt-10 grid max-w-sm grid-cols-3 gap-6 border-t border-sand-200/10 pt-6">
            {[
              ["40+", "years crafting"],
              ["1200+", "pieces built"],
              ["100%", "FSC-sourced"],
            ].map(([stat, label]) => (
              <div key={label}>
                <div className="font-display text-2xl text-terracotta-300">{stat}</div>
                <div className="text-[11px] uppercase tracking-wide text-sand-400">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating product-card cluster */}
        <div className="relative hidden h-[440px] lg:block" aria-hidden="true">
          <div
            className="absolute right-4 top-2 h-52 w-52 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-float)" }}
          >
            <Image src={cards[0]} alt="" fill sizes="220px" className="object-cover" />
          </div>
          <div
            className="absolute left-2 top-28 h-44 w-44 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-float-slow)", animationDelay: "0.6s" }}
          >
            <Image src={cards[1]} alt="" fill sizes="180px" className="object-cover" />
          </div>
          <div
            className="absolute bottom-2 right-16 h-40 w-56 overflow-hidden rounded-3xl border border-sand-200/10 shadow-2xl"
            style={{ animation: "var(--animate-drift)", animationDelay: "1.1s" }}
          >
            <Image src={cards[2]} alt="" fill sizes="224px" className="object-cover" />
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
