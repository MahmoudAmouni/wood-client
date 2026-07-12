import Image from "next/image";
import type { Banner } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface BannersProps {
  banners: Banner[];
}

// Figma "Advantages working with us" — an image beside a list of benefits,
// ending in a "Receive a consultation" call to action.
export function Banners({ banners }: BannersProps) {
  const activeBanners = banners.filter((banner) => banner.isActive);

  if (activeBanners.length === 0) {
    return null;
  }

  const lead = activeBanners[0];

  return (
    <section className="relative bg-espresso-950 py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <h2 className="mb-12 text-center font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
            Advantages working with us
          </h2>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-sand-200/10 shadow-2xl">
              <Image
                src={lead.imageUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div>
            <ul className="space-y-6">
              {activeBanners.map((banner, index) => (
                <Reveal key={banner.id} delay={index * 90}>
                  <li className="text-base text-sand-200/85">{banner.title}</li>
                </Reveal>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-7 py-3 text-sm font-semibold text-espresso-950 transition hover:-translate-y-0.5 hover:bg-terracotta-400"
            >
              Receive a consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
