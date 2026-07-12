import Image from "next/image";
import type { Banner } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface BannersProps {
  banners: Banner[];
}

export function Banners({ banners }: BannersProps) {
  const activeBanners = banners.filter((banner) => banner.isActive);

  if (activeBanners.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6">
      {activeBanners.map((banner, index) => (
        <Reveal key={banner.id} delay={index * 90}>
          <div className="group relative flex h-56 items-end overflow-hidden rounded-xl shadow-md transition-shadow hover:shadow-xl">
            <Image
              src={banner.imageUrl}
              alt={banner.title}
              fill
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-transparent" />
            <div className="relative p-6 text-cream-50">
              <span className="inline-block rounded-full bg-ember-500/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-cream-50">
                Featured
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold">{banner.title}</h3>
              <p className="mt-1 text-sm text-cream-100/90">{banner.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
