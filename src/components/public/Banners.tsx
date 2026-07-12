import Image from "next/image";
import type { Banner } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface BannersProps {
  banners: Banner[];
}

// Figma "Advantages of working with us" — an image paired with a numbered list
// of selling points, sourced from the active banners.
export function Banners({ banners }: BannersProps) {
  const activeBanners = banners.filter((banner) => banner.isActive);

  if (activeBanners.length === 0) {
    return null;
  }

  const lead = activeBanners[0];
  const points = activeBanners.slice(0, 4);

  return (
    <section className="relative bg-espresso-950 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-sand-200/10 shadow-2xl">
              <Image
                src={lead.imageUrl}
                alt={lead.title}
                fill
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 -z-10 h-40 w-40 rounded-3xl bg-terracotta-500/20 blur-2xl"
              style={{ animation: "var(--animate-glow)" }}
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-400">
              Why us
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
              Advantages of working with us
            </h2>
          </Reveal>
          <div className="mt-8 space-y-6">
            {points.map((banner, index) => (
              <Reveal key={banner.id} delay={index * 90}>
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-terracotta-400/40 font-display text-sm text-terracotta-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-sand-50">
                      {banner.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-sand-400">{banner.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-7 py-3 text-sm font-semibold text-espresso-950 transition hover:-translate-y-0.5 hover:bg-terracotta-400"
          >
            Start a project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
