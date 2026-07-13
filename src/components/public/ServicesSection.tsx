import Image from "next/image";
import type { Service } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface ServicesSectionProps {
  services: Service[];
}

// Description is stored as period-separated traits; the last one is the
// trade-off (shown with a cross), everything before it is a strength (check).
function parseTraits(description: string): { pros: string[]; con: string | null } {
  const items = description
    .split(".")
    .map((s) => s.trim())
    .filter(Boolean);
  if (items.length === 0) return { pros: [], con: null };
  return { pros: items.slice(0, -1), con: items[items.length - 1] };
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="relative bg-charcoal-950 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 timber-grain opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
            The wood we work with
          </h2>
        </Reveal>

        {services.length === 0 ? (
          <p className="mt-10 text-center text-sand-500">Materials coming soon.</p>
        ) : (
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const { pros, con } = parseTraits(service.description);
              return (
                <Reveal key={service.id} delay={index * 100} as="article">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative h-32 w-32 overflow-hidden rounded-2xl shadow-lg ring-1 ring-sand-200/10">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-sand-50">
                      {service.title}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-left text-sm text-sand-200/85">
                      {pros.map((trait) => (
                        <li key={trait} className="flex items-center gap-2">
                          <span className="text-terracotta-400">✓</span> {trait}
                        </li>
                      ))}
                      {con && (
                        <li className="flex items-center gap-2">
                          <span className="text-error-500">✕</span> {con}
                        </li>
                      )}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
