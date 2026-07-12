import type { TextSection } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface TextSectionsProps {
  sections: TextSection[];
}

// Figma "About Us" — a warm brown panel with the studio story, floating over
// the espresso page.
export function TextSections({ sections }: TextSectionsProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <section id="about" className="relative bg-espresso-950 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="panel-espresso relative overflow-hidden rounded-[2.5rem] border border-terracotta-400/15 px-6 py-14 shadow-2xl sm:px-14">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-terracotta-500/15 blur-3xl"
              style={{ animation: "var(--animate-glow)" }}
            />
            <div className="relative mx-auto max-w-3xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-300">
                About us
              </span>
              {sections.map((section, index) => (
                <div key={section.id} className={index === 0 ? "mt-4" : "mt-10"}>
                  <h2 className="font-display text-2xl font-semibold uppercase tracking-tight text-sand-50 sm:text-3xl">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-sand-200/80">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
