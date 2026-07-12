import Image from "next/image";
import type { Service } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface ServicesSectionProps {
  services: Service[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-ember-600">
            What we do
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-wood-800 sm:text-4xl">
            Crafted service, from first sketch to final finish.
          </h2>
          <p className="mt-3 text-ink-600">
            Every project begins in the workshop and ends in your home — with the same hands
            guiding it the whole way.
          </p>
        </div>
      </Reveal>

      {services.length === 0 ? (
        <p className="mt-6 text-ink-400">Services coming soon.</p>
      ) : (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 100} as="article">
              <div className="group flex h-full flex-col gap-4 rounded-xl border border-border-subtle/60 bg-cream-50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-wood-300 hover:shadow-xl">
                <div className="relative h-48 overflow-hidden rounded-lg">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {service.title}
                </h3>
                <p className="text-sm text-ink-600">{service.description}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-wood-700 transition-colors group-hover:text-ember-600">
                  Learn more
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
