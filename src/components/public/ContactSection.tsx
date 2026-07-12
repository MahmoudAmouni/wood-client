"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

// Figma "Any Questions?" — a contact form beside a decorative wood slab.
// This is a public marketing form: it validates and shows a success state
// locally (there is no public message endpoint in the API).
export function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative overflow-hidden bg-espresso-900 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 timber-grain opacity-50" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-terracotta-400">
              Get in touch
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight text-sand-50 sm:text-4xl">
              Any questions?
            </h2>
            <p className="mt-4 max-w-md text-sand-400">
              Tell us about your space or the piece you have in mind. We&apos;ll get back to you
              within two working days.
            </p>
          </Reveal>

          <Reveal delay={120}>
            {sent ? (
              <div
                className="mt-8 flex items-center gap-3 rounded-2xl border border-terracotta-400/30 bg-terracotta-400/10 px-5 py-4 text-sand-100"
                style={{ animation: "var(--animate-scale-in)" }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-500 text-espresso-950">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                Thanks — your message is on its way.
              </div>
            ) : (
              <form
                className="mt-8 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-sand-200/15 bg-espresso-850/70 px-5 py-3 text-sand-100 placeholder:text-sand-500 outline-none transition focus:border-terracotta-400/60 focus:ring-2 focus:ring-terracotta-400/20"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-2xl border border-sand-200/15 bg-espresso-850/70 px-5 py-3 text-sand-100 placeholder:text-sand-500 outline-none transition focus:border-terracotta-400/60 focus:ring-2 focus:ring-terracotta-400/20"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your project"
                  className="w-full resize-none rounded-2xl border border-sand-200/15 bg-espresso-850/70 px-5 py-3 text-sand-100 placeholder:text-sand-500 outline-none transition focus:border-terracotta-400/60 focus:ring-2 focus:ring-terracotta-400/20"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-7 py-3 text-sm font-semibold text-espresso-950 transition hover:-translate-y-0.5 hover:bg-terracotta-400"
                >
                  Send message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Decorative wood slab */}
        <Reveal delay={100}>
          <div className="relative mx-auto hidden h-80 w-full max-w-sm lg:block" aria-hidden="true">
            <div
              className="absolute inset-0 rounded-[3rem] rounded-tr-[6rem] bg-gradient-to-br from-espresso-600 via-espresso-700 to-espresso-850 shadow-2xl"
              style={{ animation: "var(--animate-float-slow)" }}
            >
              <div className="timber-grain absolute inset-0 rounded-[inherit] opacity-60" />
              <div className="absolute inset-6 rounded-[2.5rem] border border-terracotta-400/20" />
            </div>
            <div
              className="absolute -left-6 top-10 h-20 w-20 rounded-full bg-terracotta-500/20 blur-2xl"
              style={{ animation: "var(--animate-glow)" }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
