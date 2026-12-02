"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-divider)] backdrop-blur-xl" style={{ backgroundColor: "var(--nav-bg)" }}>
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="rounded-sm text-sm font-bold tracking-tight text-[var(--text-heading)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
          JD<span className="text-[var(--accent)]">.</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-5">
          {links.map(({ label, href }) => (
            <Link key={label} href={pathname === "/" ? href.slice(1) : href} className="rounded px-2 py-2 text-xs font-medium text-[var(--nav-text)] transition hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">{label}</Link>
          ))}
          <Link href="/projects" className="hidden rounded px-2 py-2 text-xs font-medium text-[var(--nav-text)] transition hover:text-[var(--accent)] sm:block">Archive</Link>
          <button onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="ml-1 inline-flex size-9 items-center justify-center rounded-full text-[var(--text-secondary)] transition hover:bg-[var(--surface-raised)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
            {theme === "dark" ? <Sun size={15}/> : <Moon size={15}/>}
          </button>
        </div>
      </div>
    </nav>
  );
}
