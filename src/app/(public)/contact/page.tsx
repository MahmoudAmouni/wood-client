import Image from "next/image";

export const metadata = { title: "Contact — BIO CWT" };

// Figma "CONTACT" page — heading, phone/address, and a map photo. No form
// here (the form lives on every other page via ContactSection).
export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-charcoal-950 py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 timber-grain opacity-50" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-semibold uppercase tracking-tight text-sand-50 sm:text-5xl">
            Contact
          </h1>
          <div className="mt-10 space-y-6 text-base text-sand-200/85">
            <div className="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-terracotta-400">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.6 21.1 2.9 13.4 2.9 4c0-.6.4-1 1-1H7.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              +420 000 000 000
            </div>
            <div className="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-terracotta-400">
                <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Na Plzeňce 1166/0, 150 00
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-sand-200/10 shadow-2xl">
          <Image src="/figma/contact-map.png" alt="Map to our workshop" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
