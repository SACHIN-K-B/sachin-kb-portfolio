"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { heroCode, profile } from "@/lib/data";

const ROLES = ["Aspirings Software Engineer", "Python Developer", "Machine Learning Enthusiast"];

function useTypedRoles() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = deleting ? 35 : 65;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return text;
}

function useTypedCode(code: string) {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 2;
      setVisible(code.slice(0, i));
      if (i >= code.length) clearInterval(interval);
    }, 18);
    return () => clearInterval(interval);
  }, [code]);

  return visible;
}

function highlightPython(line: string) {
  const keywords = /\b(class|def|self|return|import|print)\b/g;
  const strings = /("(?:[^"\\]|\\.)*")/g;
  const escaped = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const withStrings = escaped.replace(strings, '<span class="text-primary">$1</span>');
  const withKeywords = withStrings.replace(
    keywords,
    '<span class="text-accent font-semibold">$1</span>'
  );
  return withKeywords;
}

export default function Hero() {
  const typedRole = useTypedRoles();
  const typedCode = useTypedCode(heroCode);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="section-container grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Open to Software Engineer roles
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="mt-4 h-19 font-mono text-lg text-ink-soft sm:text-xl">
            <span>{typedRole}</span>
            <span className="ml-1 inline-block w-[2px] animate-blink bg-primary align-middle">
              &nbsp;
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            {profile.about}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 font-mono text-sm font-semibold text-bg shadow-glow transition-transform hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="#contact"
              data-cursor-hover
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-9 flex items-center gap-4">
            {[
              { icon: Github, href: profile.github, label: "GitHub" },
              { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                data-cursor-hover
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink-soft transition-all hover:-translate-y-1 hover:text-primary hover:shadow-glow"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="animate-float-slow absolute -top-10 -right-6 hidden h-20 w-20 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm sm:block" />
          <div
            className="animate-float absolute -bottom-8 -left-8 hidden h-24 w-24 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm sm:block"
            style={{ animationDelay: "1.2s" }}
          />

          <div className="glow-border glass-strong overflow-hidden rounded-2xl shadow-card">
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-xs text-ink-muted">
                sachin.py
              </span>
            </div>
            <pre className="min-h-[280px] overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-ink-soft sm:text-sm">
              <code dangerouslySetInnerHTML={{ __html: highlightPython(typedCode) }} />
              <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-primary" />
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-cursor-hover
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
