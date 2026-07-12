"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const NAV_LINKS = [
  { href: "#services", label: "The Wood" },
  { href: "#products", label: "Our House" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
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
          ? "border-terracotta-400/10 bg-espresso-950/90 shadow-lg shadow-black/30 backdrop-blur"
          : "border-transparent bg-espresso-950/40 backdrop-blur-sm"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          isScrolled ? "py-3" : "py-5"
        }`}
      >
        <Logo variant="light" size={isScrolled ? "sm" : "md"} />

        <nav className="hidden gap-8 text-sm font-medium text-sand-200/80 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative transition-colors hover:text-terracotta-300 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-terracotta-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-terracotta-500 px-5 py-2 text-sm font-semibold text-espresso-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-terracotta-400"
          >
            Get a quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-sand-200/20 transition hover:bg-espresso-800 md:hidden"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="flex flex-col gap-1">
            <span className={`h-0.5 w-5 bg-sand-100 transition-transform duration-200 ${isMenuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-sand-100 transition-opacity duration-200 ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-sand-100 transition-transform duration-200 ${isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {isMenuOpen && (
        <nav
          className="flex flex-col gap-1 border-t border-sand-200/10 bg-espresso-950/95 px-4 py-3 text-sm font-medium text-sand-200/80 md:hidden"
          style={{ animation: "var(--animate-fade-in-down)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-md px-2 py-2 hover:bg-espresso-800 hover:text-terracotta-300"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
