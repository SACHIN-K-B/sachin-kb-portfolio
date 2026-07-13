"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Code2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";
import { profile, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="The person behind the code"
        />

        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="animate-spin-slow absolute -inset-3 rounded-[2rem] bg-cta-gradient opacity-20 blur-xl" />
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-3">
              <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-primary/10 to-accent/10">
                {/* Replace with your profile photo: public/images/profile.jpg */}
                <img
                  src="/images/profile-placeholder.svg"
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 shadow-card">
              <MapPin size={14} className="text-primary" />
              <span className="font-mono text-xs text-ink-soft">{profile.location}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="font-display text-2xl font-semibold text-ink">
              {profile.title}
            </h3>
            <p className="mt-2 font-mono text-sm text-primary">{profile.headline}</p>
            <p className="mt-6 leading-relaxed text-ink-muted">{profile.about}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="glass flex items-center gap-3 rounded-xl p-4">
                <GraduationCap className="text-accent" size={22} />
                <div>
                  <p className="text-sm font-semibold text-ink">B.E. Computer Science</p>
                  <p className="font-mono text-xs text-ink-muted">Graduate</p>
                </div>
              </div>
              <div className="glass flex items-center gap-3 rounded-xl p-4">
                <Code2 className="text-primary" size={22} />
                <div>
                  <p className="text-sm font-semibold text-ink">Fresher</p>
                  <p className="font-mono text-xs text-ink-muted">Open to work</p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
