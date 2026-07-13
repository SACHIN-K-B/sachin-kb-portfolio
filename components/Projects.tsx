"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Search } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/data";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeTech, setActiveTech] = useState<string>("All");

  const allTech = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = projects.filter((p) => {
    const matchesQuery =
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    const matchesTech = activeTech === "All" || p.tech.includes(activeTech);
    return matchesQuery && matchesTech;
  });

  return (
    <section id="projects" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've Built"
          description="Machine learning and web projects where I've turned real-world problems into working software."
        />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="glass flex w-full max-w-sm items-center gap-2 rounded-full px-4 py-2.5">
            <Search size={16} className="text-ink-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {allTech.slice(0, 8).map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveTech(tech)}
                data-cursor-hover
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  activeTech === tech
                    ? "bg-cta-gradient text-bg font-semibold"
                    : "glass text-ink-soft hover:text-primary"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="glass group relative flex flex-col overflow-hidden rounded-2xl p-7 shadow-card transition-shadow hover:shadow-glow"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100" />

                <h3 className="font-display text-xl font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-ink-soft">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2.5 font-mono text-xs text-ink transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Github size={14} /> Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-cta-gradient px-4 py-2.5 font-mono text-xs font-semibold text-bg transition-transform hover:scale-105"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-ink-muted">
            No projects match your search. Try a different keyword or filter.
          </p>
        )}
      </div>
    </section>
  );
}
