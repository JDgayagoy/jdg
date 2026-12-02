import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from "lucide-react";

const entries = [
  { date: "NOV 2026 — PRESENT", type: "ROLE", title: "Application Database Administrator", organization: "eBizolution Inc.", detail: "Supporting application databases and the systems that keep business software dependable.", icon: BriefcaseBusiness },
  { date: "MAY 2026 — JUN 2026", type: "PROGRAM", title: "Software Engineer Track Participant", organization: "WhiteCloak Launchpad Program", detail: "Completed a structured software engineering learning track focused on building production-minded applications.", icon: BriefcaseBusiness },
  { date: "DEC 2025 — FEB 2026", type: "INTERNSHIP", title: "Commercial Technology Intern", organization: "Golden Suntec Solutions Inc.", detail: "Gained hands-on exposure to commercial technology systems and day-to-day technical operations.", icon: BriefcaseBusiness },
  { date: "OCT 2022 — MAY 2026", type: "EDUCATION", title: "Bachelor of Science in Computer Science", organization: "Cagayan State University — Carig Campus", detail: "Built a foundation in software, systems, and computing through a Computer Science degree.", icon: GraduationCap },
];

export default function Career() {
  return (
    <section id="experience" className="border-b border-[var(--border-divider)] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div><p className="section-eyebrow">02 / EXPERIENCE</p><h2 className="section-title">The path so far.</h2><a href="/file/Resume-JohnDavidGayagoy.pdf" download className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:underline">Full resume <ArrowUpRight size={15}/></a></div>
        <ol className="relative border-l border-[var(--border-divider)]">
          {entries.map(({ date, type, title, organization, detail, icon: Icon }) => (
            <li key={organization} className="relative pb-8 pl-7 last:pb-0">
              <span className="absolute -left-[17px] top-0 flex size-8 items-center justify-center rounded-full border border-[var(--border-divider)] bg-[var(--surface-card)] text-[var(--accent)]"><Icon size={15}/></span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><span className="font-mono text-[10px] tracking-wider text-[var(--accent)]">{date}</span><span className="rounded border border-[var(--border-divider)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--text-muted)]">{type}</span></div>
              <h3 className="mt-2 text-base font-semibold text-[var(--text-heading)]">{title}</h3><p className="mt-1 text-sm text-[var(--text-secondary)]">{organization}</p><p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-muted)]">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
