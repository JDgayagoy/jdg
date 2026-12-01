"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

const links = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-divider)] backdrop-blur-xl" style={{ backgroundColor: "var(--nav-bg)" }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-10">
        <Link href="/" className="flex items-center gap-2.5 rounded-sm text-[var(--text-heading)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
          <span className="flex size-8 items-center justify-center rounded border border-[var(--border-divider)] bg-[var(--surface-card)] font-mono text-xs font-bold text-[var(--accent)]">JD</span>
          <span className="hidden font-mono text-xs tracking-wide sm:block">JD<span className="text-[var(--text-muted)]">.SYS</span></span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-5">
          {links.map(({ label, href }) => (
            <Link key={label} href={pathname === "/" ? href.slice(1) : href} className="rounded px-2 py-2 text-xs font-medium text-[var(--nav-text)] transition hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">{label}</Link>
          ))}
          <Link href="/projects" className="hidden rounded px-2 py-2 text-xs font-medium text-[var(--nav-text)] transition hover:text-[var(--accent)] sm:block">Archive</Link>
          <button onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="ml-1 inline-flex size-9 items-center justify-center rounded-md border border-[var(--border-divider)] text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
            {theme === "dark" ? <Sun size={15}/> : <Moon size={15}/>}
          </button>
        </div>
      </div>
    </nav>
  );
}
