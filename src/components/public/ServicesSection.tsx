import Image from "next/image";
import type { Service } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface ServicesSectionProps {
  services: Service[];
}

// Figma "The wood we work with" — centered heading over rounded swatch cards.
export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="relative bg-espresso-950 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 timber-grain opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-400">
              Materials
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
              The wood we work with
            </h2>
            <p className="mt-4 text-sand-400">
              Each species is chosen for its grain, durability, and character — then finished by
              hand in our workshop.
            </p>
          </div>
        </Reveal>

        {services.length === 0 ? (
          <p className="mt-10 text-center text-sand-500">Materials coming soon.</p>
        ) : (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 100} as="article">
                <div className="group flex h-full flex-col items-center rounded-3xl border border-sand-200/10 bg-espresso-850/60 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-terracotta-400/40 hover:bg-espresso-800">
                  <div className="relative h-40 w-40 overflow-hidden rounded-2xl shadow-lg ring-1 ring-sand-200/10">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold text-sand-50">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-400">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
