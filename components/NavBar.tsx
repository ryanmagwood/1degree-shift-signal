"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/signals", label: "Signals" },
  { href: "/methodology", label: "Methodology" },
  { href: "/scoring", label: "Scoring" },
  { href: "/pipeline", label: "Pipeline" },
  { href: "/pilot", label: "Pilot" },
  { href: "/add", label: "Add" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-white/90">
          <span className="text-purple-300">1°</span>
          <span className="text-white">/</span>
          <span>1-DEGREE SHIFT Signal</span>
        </Link>
        <nav className="hidden items-center gap-2 text-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 transition ${
                pathname === link.href
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-purple-200">
            PILOT PREVIEW
          </span>
        </div>
      </div>
    </header>
  );
}
