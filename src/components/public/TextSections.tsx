import Image from "next/image";
import type { TextSection } from "@/lib/types";
import { Reveal } from "@/components/ui/Reveal";

interface TextSectionsProps {
  sections: TextSection[];
}

// Figma "ABOUT US" — a warm brown panel with the studio paragraph and three
// floating workshop photos.
export function TextSections({ sections }: TextSectionsProps) {
  if (sections.length === 0) {
    return null;
  }

  const about = sections[0];
  const [lead, ...rest] = about.body.split(" - ");

  return (
    <section id="about" className="relative bg-espresso-950 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="panel-espresso relative overflow-hidden rounded-[2.5rem] border border-terracotta-400/15 p-8 shadow-2xl sm:p-14">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-terracotta-500/15 blur-3xl"
              style={{ animation: "var(--animate-glow)" }}
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 className="font-display text-2xl font-semibold uppercase tracking-tight text-sand-50 sm:text-3xl">
                  {about.title}
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-sand-200/80">
                  <span className="font-semibold text-sand-50">{lead}</span>
                  {rest.length > 0 ? " - " + rest.join(" - ") : ""}
                </p>
              </div>

              <div className="relative hidden h-64 lg:block" aria-hidden="true">
                <div
                  className="absolute right-0 top-0 h-28 w-28 overflow-hidden rounded-2xl border border-sand-200/10 shadow-xl"
                  style={{ animation: "var(--animate-float)" }}
                >
                  <Image src="/figma/about-photo-1.jpg" alt="" fill sizes="112px" className="object-cover" />
                </div>
                <div
                  className="absolute left-0 top-16 h-40 w-40 overflow-hidden rounded-2xl border border-sand-200/10 shadow-xl"
                  style={{ animation: "var(--animate-float-slow)", animationDelay: "0.5s" }}
                >
                  <Image
                    src="/figma/about-photo-main.jpg"
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <div
                  className="absolute bottom-0 right-10 h-24 w-24 overflow-hidden rounded-2xl border border-sand-200/10 shadow-xl"
                  style={{ animation: "var(--animate-drift)", animationDelay: "1s" }}
                >
                  <Image src="/figma/about-photo-2.jpg" alt="" fill sizes="96px" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
