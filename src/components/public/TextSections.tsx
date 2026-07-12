import type { TextSection } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface TextSectionsProps {
  sections: TextSection[];
}

export function TextSections({ sections }: TextSectionsProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <section id="about" className="relative bg-cream-50 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        {sections.map((section, index) => (
          <Reveal key={section.id} delay={index * 120}>
            <div className="mb-12 last:mb-0">
              <span
                className="mx-auto block h-px w-16 bg-wood-300"
                aria-hidden="true"
              />
              <h2 className="mt-6 font-display text-2xl font-semibold text-wood-800 sm:text-3xl">
                {section.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-600">{section.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
