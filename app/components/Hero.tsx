import { ArrowDown, ArrowUpRight, Download, Server, Terminal } from "lucide-react";

const focusAreas = ["Linux", "Docker", "PostgreSQL", "Prometheus", "Grafana", "n8n"];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-[var(--border-divider)] px-6 pb-16 pt-32 sm:px-10 sm:pb-24 sm:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(var(--grid-line)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border-divider)] bg-[var(--surface-card)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            <span className="size-2 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
            Tuguegarao City, Philippines
          </div>
          <p className="mb-3 font-mono text-sm tracking-wide text-[var(--accent)]">HELLO, I&apos;M JD <span className="text-[var(--text-muted)]">/ SYSTEMS & AUTOMATION</span></p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-[var(--text-heading)] sm:text-7xl lg:text-[5.5rem]">Junior DevOps<br className="hidden sm:block" /> Engineer<span className="text-[var(--accent)]">.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
            System Administration <span className="text-[var(--accent)]">·</span> Systems Engineering <span className="text-[var(--accent)]">·</span> AI Automation
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--text-paragraph)] sm:text-base">
            I build and run the infrastructure behind reliable software—from Linux systems and databases to monitoring and automation that takes repetitive work off people&apos;s hands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:johndavidgayagoy@gmail.com" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-contrast)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">Email me <ArrowUpRight size={16} /></a>
            <a href="/file/Resume-JohnDavidGayagoy.pdf" download="Resume-JohnDavidGayagoy.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[var(--border-divider)] bg-[var(--surface-card)] px-5 text-sm font-medium text-[var(--text-heading)] transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"><Download size={16} /> Download resume</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-2" aria-label="Key areas of focus">
            {focusAreas.map((area) => <span key={area} className="rounded border border-[var(--border-divider)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">{area}</span>)}
          </div>
        </div>
        <div className="relative rounded-xl border border-[var(--border-divider)] bg-[var(--surface-card)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:p-6">
          <div className="mb-6 flex items-center justify-between border-b border-[var(--border-divider)] pb-4">
            <div className="flex items-center gap-2"><Terminal size={16} className="text-[var(--accent)]"/><span className="font-mono text-xs text-[var(--text-secondary)]">jd@portfolio:~</span></div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">PROFILE</span>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 font-mono text-xs sm:text-sm">
            <dt className="text-[var(--text-muted)]">role</dt><dd className="text-[var(--text-heading)]">Junior DevOps Engineer</dd>
            <dt className="text-[var(--text-muted)]">focus</dt><dd className="text-[var(--text-heading)]">Systems · Automation</dd>
            <dt className="text-[var(--text-muted)]">toolbox</dt><dd className="text-[var(--text-heading)]">Containers · Data · Observability</dd>
            <dt className="text-[var(--text-muted)]">mode</dt><dd className="flex items-center gap-2 text-[var(--accent)]"><Server size={14}/> Building & learning</dd>
          </dl>
          <div className="mt-7 rounded-md border border-[var(--border-divider)] bg-[var(--background)] px-3 py-3 font-mono text-[11px] leading-6 text-[var(--text-secondary)]"><span className="text-[var(--accent)]">$</span> make systems reliable<br/><span className="text-[var(--text-muted)]">› monitor · automate · improve</span></div>
          <a href="#work" className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]">Explore selected work <ArrowDown size={14}/></a>
        </div>
      </div>
    </section>
  );
}
