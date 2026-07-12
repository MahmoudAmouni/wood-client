import Image from "next/image";
import type { Product } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface ProductsSectionProps {
  products: Product[];
}

export function ProductsSection({ products }: ProductsSectionProps) {
  return (
    <section id="products" className="relative overflow-hidden bg-wood-50 py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 wood-grain opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-ember-600">
                Our collection
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-wood-800 sm:text-4xl">
                Signature pieces, one grain at a time.
              </h2>
            </div>
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-sm font-medium text-wood-700 hover:text-ember-600"
            >
              View the full catalog
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>

        {products.length === 0 ? (
          <p className="mt-6 text-ink-400">Products coming soon.</p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => {
              const coverImage = product.images[0];
              return (
                <Reveal key={product.id} delay={index * 100} as="article">
                  <div className="group flex h-full flex-col overflow-hidden rounded-xl bg-cream-50 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                    <div className="relative h-64 overflow-hidden">
                      {coverImage ? (
                        <Image
                          src={coverImage.url}
                          alt={product.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-[900ms] group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-ink-400">
                          No image
                        </div>
                      )}
                      <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-wood-800 shadow-sm">
                        {product.woodType}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold text-ink-900">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-ink-600">{product.description}</p>
                      <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                        <span className="text-xs uppercase tracking-wide text-ink-400">
                          Made to order
                        </span>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 text-sm font-medium text-wood-700 transition-colors group-hover:text-ember-600"
                        >
                          Enquire
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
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
