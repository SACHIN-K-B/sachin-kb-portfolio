import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="section-container flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <a href="#home" className="font-display text-lg font-semibold text-ink">
            {"<"}
            <span className="text-gradient">Sachin</span>
            {" />"}
          </a>
          <p className="mt-2 max-w-xs text-sm text-ink-muted">
            Aspiring Software Engineer building thoughtful, real-world software.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, href: profile.github },
            { icon: Linkedin, href: profile.linkedin },
            { icon: Mail, href: `mailto:${profile.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:text-primary"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-xs text-ink-muted">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
      </p>
    </footer>
  );
}
