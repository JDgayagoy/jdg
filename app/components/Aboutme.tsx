import { Activity, Bot, Boxes } from "lucide-react";

const pillars = [
  { icon: Boxes, title: "Systems first", detail: "Linux, databases, containers, and the fundamentals that keep services dependable." },
  { icon: Activity, title: "Observable by design", detail: "Make service health visible through useful metrics, logs, and clear operational signals." },
  { icon: Bot, title: "Automation with purpose", detail: "Use scripts and AI-assisted workflows to reduce repetitive operational work." },
];

export default function Aboutme() {
  return (
    <section id="about" className="border-b border-[var(--border-divider)] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="section-eyebrow">04 / APPROACH</p>
          <h2 className="section-title">How I think<br/>about systems.</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--text-secondary)]">I&apos;m JD—a Computer Science graduate who enjoys connecting infrastructure, software, and practical automation.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {pillars.map(({ icon: Icon, title, detail }, index) => (
            <article key={title} className="rounded-lg border border-[var(--border-divider)] bg-[var(--surface-card)] p-5 transition hover:-translate-y-1 hover:border-[var(--accent)]">
              <div className="mb-7 flex items-center justify-between"><Icon size={19} className="text-[var(--accent)]"/><span className="font-mono text-[10px] text-[var(--text-muted)]">0{index + 1}</span></div>
              <h3 className="text-sm font-semibold text-[var(--text-heading)]">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-[var(--text-secondary)]">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
