"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const iconClass = "shrink-0";

const NAV_ITEMS: NavItem[] = [
  {
    href: "/dashboard/homepage",
    label: "Homepage",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={iconClass}>
        <path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-6H10v6H6a2 2 0 0 1-3-2v-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: "/dashboard/services",
    label: "Services",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={iconClass}>
        <path d="M14 6l4 4-9 9H5v-4l9-9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M13 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/dashboard/products",
    label: "Products",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={iconClass}>
        <path d="M3 7l9-4 9 4-9 4-9-4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 12l9 4 9-4M3 17l9 4 9-4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: "/dashboard/price-list",
    label: "Price List",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={iconClass}>
        <path d="M4 4h16v16H4V4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M4 10h16M10 10v10" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden w-60 shrink-0 flex-col border-r border-border-subtle bg-cream-50 md:flex">
      <div className="px-5 py-5 border-b border-border-subtle">
        <Logo size="sm" />
      </div>
      <div className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-wood-700 text-cream-50 shadow-sm"
                  : "text-ink-600 hover:bg-cream-100 hover:text-wood-700"
              }`}
            >
              <span
                className={`transition-transform ${isActive ? "" : "group-hover:translate-x-0.5"}`}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className="border-t border-border-subtle p-4 text-xs text-ink-400">
        <p className="font-medium text-ink-600">BIO CWT CMS</p>
        <p className="mt-0.5">v1.0 · Studio build</p>
      </div>
    </nav>
  );
}
