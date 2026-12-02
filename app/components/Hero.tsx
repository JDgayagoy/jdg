import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

const strengths = [
  { label: "Systems", detail: "Linux · Containers · Data" },
  { label: "Observability", detail: "Metrics · Monitoring" },
  { label: "Automation", detail: "Python · n8n · AI" },
];

export default function Hero() {
  return (
    <section id="home" className="border-b border-[var(--border-divider)] px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
          <Image
            src="/images/icon.webp"
            alt="Illustrated portrait of John David Gayagoy"
            width={128}
            height={128}
            priority
            className="size-24 rounded-full border border-[var(--border-divider)] bg-[var(--surface-card)] object-cover shadow-sm sm:size-32"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">Tuguegarao City, Philippines</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-[var(--text-heading)] sm:text-4xl">John David Gayagoy</h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">Junior DevOps Engineer <span className="px-1 text-[var(--accent)]">·</span> Systems &amp; Automation</p>
          </div>
        </div>

        <h2 className="mt-9 text-3xl font-semibold leading-tight tracking-[-0.045em] text-[var(--text-heading)] sm:mt-12 sm:text-[2.6rem]">
          I build, operate &amp; <span className="text-[var(--accent)]">optimize.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-[17px] sm:leading-8">
          I build and run the infrastructure behind reliable software—from Linux systems and databases to monitoring and automation that takes repetitive work off people&apos;s hands.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="mailto:johndavidgayagoy@gmail.com" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[var(--text-heading)] px-5 text-sm font-semibold text-[var(--background)] transition hover:bg-[var(--accent)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">Let&apos;s connect <ArrowUpRight size={16} /></a>
          <a href="/file/Resume-JohnDavidGayagoy.pdf" download="Resume-JohnDavidGayagoy.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[var(--border-divider)] bg-[var(--surface-card)] px-5 text-sm font-medium text-[var(--text-heading)] transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"><Download size={16} /> View resume</a>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-3" aria-label="Areas of focus">
          {strengths.map(({ label, detail }, index) => (
            <div key={label} className="rounded-lg border border-[var(--border-divider)] bg-[var(--surface-card)] px-4 py-3.5">
              <p className="text-base font-semibold tracking-tight text-[var(--text-heading)]"><span className="mr-2 font-mono text-xs text-[var(--accent)]">0{index + 1}</span>{label}</p>
              <p className="mt-1.5 text-xs leading-5 text-[var(--text-secondary)]">{detail}</p>
            </div>
          ))}
        </div>
        <a href="#work" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)]">Explore selected work <ArrowDown size={15} /></a>
      </div>
    </section>
  );
}
