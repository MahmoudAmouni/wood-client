"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#about", label: "About" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        isScrolled
          ? "border-border-subtle bg-cream-50/95 shadow-sm backdrop-blur"
          : "border-transparent bg-cream-50/70 backdrop-blur"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          isScrolled ? "py-3" : "py-5"
        }`}
      >
        <Logo size={isScrolled ? "sm" : "md"} />

        <nav className="hidden gap-8 text-sm font-medium text-ink-600 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative transition-colors hover:text-wood-700 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-ember-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#products"
            className="inline-flex items-center rounded-md bg-wood-700 px-4 py-2 text-sm font-medium text-cream-50 shadow-sm transition hover:bg-wood-800 hover:shadow"
          >
            Shop the collection
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle transition hover:bg-cream-100 md:hidden"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-1">
            <span
              className={`h-0.5 w-5 bg-ink-900 transition-transform duration-200 ${
                isMenuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-ink-900 transition-opacity duration-200 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-ink-900 transition-transform duration-200 ${
                isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {isMenuOpen && (
        <nav
          className="flex flex-col gap-1 border-t border-border-subtle px-4 py-3 text-sm font-medium text-ink-600 md:hidden"
          style={{ animation: "var(--animate-fade-in-down)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-md px-2 py-2 hover:bg-cream-100 hover:text-wood-700"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
