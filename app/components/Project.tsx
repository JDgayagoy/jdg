import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

const FEATURED = [
  { title: "NiceRice", summary: "An IoT-enabled rice drying machine with a companion mobile app for remote monitoring and control." },
  { title: "Telehealth Pro", summary: "A telemedicine platform for appointment scheduling, medical records, and real-time video consultations." },
  { title: "Toco", summary: "A detective puzzle PWA built around AI witness conversations and a deliberately limited context budget." },
  { title: "Travel Ops", summary: "A booking and tour operations platform built for travel agencies in Batanes." },
].map(({ title, summary }) => ({ project: PROJECTS.find((project) => project.title === title), summary }))
  .filter((item) => item.project !== undefined);

export default function Project() {
  return (
    <section id="work" className="border-b border-[var(--border-divider)] px-6 py-16 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><p className="section-eyebrow">01 / SELECTED WORK</p><h2 className="section-title">Systems, software<br className="hidden sm:block"/> & experiments.</h2></div><a href="/projects" className="inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:underline">All projects <ArrowUpRight size={15}/></a></div>
        <div className="grid gap-4 md:grid-cols-2">
          {FEATURED.map(({ project, summary }, index) => (
            <article key={project.id} className="group overflow-hidden rounded-xl border border-[var(--border-divider)] bg-[var(--surface-card)] transition hover:-translate-y-1 hover:border-[var(--accent)]">
              <div className="relative aspect-[16/8] overflow-hidden bg-[var(--background)]"><Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-[1.03]"/><span className="absolute left-4 top-4 rounded border border-white/20 bg-black/60 px-2 py-1 font-mono text-[10px] text-white">0{index + 1}</span></div>
              <div className="p-5 sm:p-6"><div className="flex items-start justify-between gap-4"><h3 className="text-lg font-semibold text-[var(--text-heading)]">{project.title}</h3><div className="flex gap-3">{project.website !== "#" && project.website !== "none" && <a href={project.website} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`} className="text-[var(--text-muted)] hover:text-[var(--accent)]"><ArrowUpRight size={17}/></a>}{project.source !== "#" && project.source !== "private" && <a href={project.source} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`} className="text-[var(--text-muted)] hover:text-[var(--accent)]"><Code2 size={17}/></a>}</div></div>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">{project.techStack.slice(0, 5).map((tech) => <li key={tech} className="rounded border border-[var(--border-divider)] px-2 py-1 font-mono text-[10px] text-[var(--text-muted)]">{tech}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
