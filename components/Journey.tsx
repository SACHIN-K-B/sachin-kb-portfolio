"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { journey } from "@/lib/data";

export default function Journey() {
  return (
    <section id="journey" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Journey"
          title="Education & Experience"
          description="A chronological look at where I've studied and where I'm headed next."
        />

        <div className="relative mx-auto max-w-2xl">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-1/2" />

          <div className="space-y-10">
            {journey.map((item, index) => {
              const Icon = item.type === "education" ? GraduationCap : Briefcase;
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    isLeft
                      ? "sm:pr-10 sm:text-right"
                      : "sm:ml-auto sm:flex-row-reverse sm:pl-10 sm:text-left"
                  }`}
                >
                  <span className="glass-strong glow-border relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-primary sm:absolute sm:top-0 sm:left-auto sm:-translate-x-1/2">
                    <Icon size={18} />
                  </span>

                  <div className="glass w-full rounded-2xl p-6">
                    <span className="font-mono text-xs uppercase tracking-wider text-primary">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">{item.place}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
