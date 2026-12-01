const groups = [
  { label: "INFRASTRUCTURE & DEVOPS", number: "01", items: ["Linux / WSL", "Docker", "Git", "GitLab", "GitHub Actions", "CI/CD"] },
  { label: "MONITORING & DATA", number: "02", items: ["Prometheus", "Grafana", "PostgreSQL", "Supabase", "MongoDB"] },
  { label: "AUTOMATION & AI", number: "03", items: ["n8n", "Python", "AI workflows", "LLM applications"] },
];
const development = ["TypeScript", "JavaScript", "React / Next.js", "Laravel / PHP", "C#", "C++", "Flutter"];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-[var(--border-divider)] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div><p className="section-eyebrow">03 / TOOLKIT</p><h2 className="section-title">Tools for the<br/>work that matters.</h2><p className="mt-4 max-w-sm text-sm leading-7 text-[var(--text-secondary)]">A practical toolkit across infrastructure, observability, data, and automation.</p></div>
        <div className="divide-y divide-[var(--border-divider)] border-y border-[var(--border-divider)]">
          {groups.map((group) => (
            <div key={group.number} className="grid gap-3 py-5 sm:grid-cols-[190px_1fr] sm:gap-6">
              <div className="flex items-center gap-3"><span className="font-mono text-[10px] text-[var(--accent)]">{group.number}</span><h3 className="font-mono text-[10px] tracking-[0.11em] text-[var(--text-muted)]">{group.label}</h3></div>
              <ul className="flex flex-wrap gap-2">{group.items.map((item) => <li key={item} className="rounded border border-[var(--border-divider)] bg-[var(--surface-card)] px-2.5 py-1.5 text-xs text-[var(--text-heading)]">{item}</li>)}</ul>
            </div>
          ))}
          <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between text-sm text-[var(--text-secondary)]"><span>Also builds with</span><span className="font-mono text-xs text-[var(--accent)] group-open:rotate-45 transition">+</span></summary><ul className="mt-4 flex flex-wrap gap-2">{development.map((item) => <li key={item} className="rounded border border-[var(--border-divider)] px-2.5 py-1.5 text-xs text-[var(--text-muted)]">{item}</li>)}</ul></details>
        </div>
      </div>
    </section>
  );
}
