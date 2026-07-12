import { Logo } from "@/components/ui/Logo";

// Figma footer: logo, phone, address, Privacy Policy link — no social icons
// or extra columns in the original design.
export function Footer() {
  return (
    <footer className="border-t border-sand-200/10 bg-espresso-950">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo variant="light" size="sm" />

        <div className="flex flex-col gap-3 text-sm text-sand-200/80 sm:flex-row sm:items-center sm:gap-10">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.6 21.1 2.9 13.4 2.9 4c0-.6.4-1 1-1H7.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            +420 000 000 000
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx="12" cy="9.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            Na Plzeňce 1166/0, 150 00
          </div>
        </div>
      </div>
      <div className="border-t border-sand-200/10">
        <div className="mx-auto px-4 py-4 text-xs text-sand-500 sm:px-6">
          <a href="#" className="hover:text-sand-200">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}
