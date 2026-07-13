"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Certifications"
          title="Achievements & Certifications"
          description="Add your certificates here — swap the placeholders below with your own credentials."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 text-center shadow-card"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cta-gradient text-bg">
                <Award size={28} />
              </div>
              <h3 className="font-display text-base font-semibold text-ink">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-ink-soft">
                <BadgeCheck size={12} className="text-primary" />
                {cert.year}
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">
                Placeholder — replace with your certificate
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
