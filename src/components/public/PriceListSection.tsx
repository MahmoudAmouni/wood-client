"use client";

import { useMemo, useState } from "react";
import type { PriceListItem } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface PriceListSectionProps {
  items: PriceListItem[];
}

function groupByCategory(items: PriceListItem[]): Map<string, PriceListItem[]> {
  const groups = new Map<string, PriceListItem[]>();
  for (const item of items) {
    const group = groups.get(item.category) ?? [];
    group.push(item);
    groups.set(item.category, group);
  }
  return groups;
}

function formatNum(n: number): string {
  return n.toLocaleString("cs-CZ", { maximumFractionDigits: 4 });
}

// Figma "PRICE LIST" — a dimension table paired with a pricing table per
// wood category, two categories per page with dot pagination between pages.
export function PriceListSection({ items }: PriceListSectionProps) {
  const categories = useMemo(() => [...groupByCategory(items).entries()], [items]);
  const pages = useMemo(() => {
    const chunks: (typeof categories)[] = [];
    for (let i = 0; i < categories.length; i += 2) {
      chunks.push(categories.slice(i, i + 2));
    }
    return chunks;
  }, [categories]);
  const [page, setPage] = useState(0);

  if (categories.length === 0) {
    return null;
  }

  return (
    <section id="prices" className="relative bg-espresso-950 py-24">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <h1 className="text-center font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
            Price list
          </h1>
        </Reveal>

        <div className="mt-14 space-y-6">
          {pages[page]?.map(([category, rows]) => (
            <Reveal key={category}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl bg-sand-50 text-espresso-950">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs uppercase tracking-wide text-espresso-700">
                        <th className="px-4 py-3 font-semibold">{category}</th>
                        <th className="px-4 py-3 font-semibold">délka</th>
                        <th className="px-4 py-3 font-semibold">šířka</th>
                        <th className="px-4 py-3 font-semibold">tloušťka</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.id} className="border-t border-espresso-950/10">
                          <td className="px-4 py-2.5" />
                          <td className="px-4 py-2.5">{row.length}</td>
                          <td className="px-4 py-2.5">{row.width}</td>
                          <td className="px-4 py-2.5">{row.thickness}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="overflow-hidden rounded-2xl bg-sand-50 text-espresso-950">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="text-xs uppercase tracking-wide text-espresso-700">
                        <th className="px-4 py-3 font-semibold">m3</th>
                        <th className="px-4 py-3 font-semibold">cena m3</th>
                        <th className="bg-terracotta-400/70 px-4 py-3 font-semibold">cena ks.</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.id} className="border-t border-espresso-950/10">
                          <td className="px-4 py-2.5">{formatNum(row.volumeM3)}</td>
                          <td className="px-4 py-2.5">{formatNum(row.pricePerM3)}</td>
                          <td className="bg-terracotta-400/20 px-4 py-2.5">
                            {formatNum(row.pricePerPiece)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {pages.length > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {pages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPage(index)}
                aria-label={`Page ${index + 1}`}
                className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                  index === page
                    ? "border-terracotta-400 ring-2 ring-terracotta-400/40"
                    : "border-sand-200/30 bg-sand-200/10 hover:border-sand-200/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
