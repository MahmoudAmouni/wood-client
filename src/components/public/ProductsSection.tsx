"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface ProductsSectionProps {
  products: Product[];
}

// Figma "OUR WORK" — a plain rounded showcase photo with arrow + dot
// controls, no text overlay. Autoplays, pausing on hover.
export function ProductsSection({ products }: ProductsSectionProps) {
  const slides = products.filter((product) => product.images[0]?.url);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setActive((i) => (i + dir + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  return (
    <section id="products" className="relative bg-espresso-900 py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
            Our work
          </h2>
        </Reveal>

        <Reveal>
          <div
            className="relative mx-auto mt-14 max-w-4xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-sand-200/10 shadow-2xl">
              {slides.map((product, index) => (
                <div
                  key={product.id}
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{ opacity: index === active ? 1 : 0 }}
                  aria-hidden={index !== active}
                >
                  <Image
                    src={product.images[0].url}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 56rem, 100vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand-200/20 bg-espresso-950/60 text-sand-100 backdrop-blur transition hover:border-terracotta-400 hover:text-terracotta-300"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand-200/20 bg-espresso-950/60 text-sand-100 backdrop-blur transition hover:border-terracotta-400 hover:text-terracotta-300"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>

                <div className="mt-6 flex justify-center gap-2">
                  {slides.map((product, index) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Slide ${index + 1}`}
                      className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                        index === active
                          ? "border-terracotta-400 bg-transparent ring-2 ring-terracotta-400/40"
                          : "border-sand-200/30 bg-sand-200/10 hover:border-sand-200/60"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
