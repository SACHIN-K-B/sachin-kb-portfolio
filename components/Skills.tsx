"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Cpu,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { skills, tools } from "@/lib/data";

const categoryIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  "Machine Learning": BrainCircuit,
  "Computer Science": Cpu,
};

function CircularProgress({ value }: { value: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg width="64" height="64" viewBox="0 0 64 64" className="-rotate-90">
      <circle cx="32" cy="32" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="5" fill="none" />
      <motion.circle
        cx="32"
        cy="32"
        r={radius}
        stroke="url(#circleGradient)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: circumference * (1 - value / 100) }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <defs>
        <linearGradient id="circleGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#7B61FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Toolkit"
          description="A breakdown of the languages, frameworks, and computer science fundamentals I use to build and reason about software."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, groupIndex) => {
            const Icon = categoryIcons[group.category] ?? Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: groupIndex * 0.05 }}
                className="glass rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-primary">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm text-ink-soft">{item.name}</span>
                        <span className="font-mono text-xs text-ink-muted">{item.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className="h-full rounded-full bg-cta-gradient"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass mt-6 rounded-2xl p-6"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="glass flex h-10 w-10 items-center justify-center rounded-xl text-accent">
              <Wrench size={20} />
            </span>
            <h3 className="font-display text-lg font-semibold text-ink">Tools</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="glass rounded-full px-4 py-2 font-mono text-xs text-ink-soft transition-colors hover:text-primary"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {skills[0].items.slice(0, 5).map((item) => (
            <div key={item.name} className="flex flex-col items-center gap-2">
              <div className="relative flex items-center justify-center">
                <CircularProgress value={item.level} />
                <span className="absolute font-mono text-xs text-ink">{item.level}%</span>
              </div>
              <span className="text-xs text-ink-muted">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
