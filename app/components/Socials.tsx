import { ArrowUpRight, Code2, BriefcaseBusiness, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", handle: "JDgayagoy", href: "https://github.com/JDgayagoy", icon: Code2 },
  { label: "LinkedIn", handle: "johndavidgayagoy", href: "https://linkedin.com/in/johndavidgayagoy", icon: BriefcaseBusiness },
  { label: "Email", handle: "Say hello", href: "mailto:johndavidgayagoy@gmail.com", icon: Mail },
];

export default function Socials() {
  return (
    <div className="border-b border-[var(--border-divider)] px-6 py-4 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 sm:gap-5">
        <span className="mr-1 font-mono text-[10px] tracking-widest text-[var(--text-muted)]">FIND ME</span>
        {socials.map(({ label, handle, href, icon: Icon }) => (
          <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noreferrer"} className="inline-flex items-center gap-2 rounded text-xs text-[var(--text-secondary)] transition hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent)]"><Icon size={14}/><span>{handle}</span><ArrowUpRight size={11} className="opacity-60"/></a>
        ))}
      </div>
    </div>
  );
}
