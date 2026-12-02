import { ArrowUpRight, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="px-6 pb-10 pt-16 sm:px-10 sm:pt-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 border-b border-[var(--border-divider)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="section-eyebrow">05 / LET&apos;S CONNECT</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--text-heading)] sm:text-4xl">Have a systems challenge?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">I&apos;m always interested in infrastructure, operations, and automation work. Let&apos;s talk.</p></div>
        <a href="mailto:johndavidgayagoy@gmail.com" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-contrast)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"><Mail size={15}/> Email JD <ArrowUpRight size={15}/></a>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 pt-5 font-mono text-[10px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} John David Gayagoy</span><span>Built with curiosity. Operated with care.</span><a href="#home" className="w-fit text-[var(--text-secondary)] hover:text-[var(--accent)]">Back to top ↑</a></div>
    </footer>
  );
}
