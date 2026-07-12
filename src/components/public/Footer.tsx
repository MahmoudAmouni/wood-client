import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-sand-200/10 bg-espresso-950 text-sand-200/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div className="sm:col-span-2">
          <Logo variant="light" size="lg" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand-400">
            Sustainably sourced hardwood, handcrafted into solid-wood products built for
            generations.
          </p>
          <div className="mt-6 flex gap-3">
            {["Instagram", "Pinterest", "Behance"].map((label) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sand-200/15 text-sand-400 transition hover:border-terracotta-400 hover:text-terracotta-300"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-sand-50">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#services" className="transition hover:text-terracotta-300">The wood we use</a></li>
            <li><a href="#products" className="transition hover:text-terracotta-300">Our house</a></li>
            <li><a href="#about" className="transition hover:text-terracotta-300">About us</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-sand-50">
            Visit
          </h3>
          <address className="mt-3 space-y-1 text-sm not-italic">
            <div>18 Millwright Lane</div>
            <div>Portland, OR</div>
            <div className="mt-2 text-terracotta-300">hello@woodand.co</div>
          </address>
        </div>
      </div>
      <div className="border-t border-sand-200/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 py-5 text-xs text-sand-500 sm:flex-row sm:px-6">
          <p>&copy; {new Date().getFullYear()} Wood &amp; Co. All rights reserved.</p>
          <p>Handcrafted in the Pacific Northwest.</p>
        </div>
      </div>
    </footer>
  );
}
