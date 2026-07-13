"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together"
          description="I'm actively looking for Software Engineer opportunities — feel free to reach out."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {[
              { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
              { icon: MapPin, label: "Location", value: profile.location, href: "#" },
              { icon: Github, label: "GitHub", value: "View Profile", href: profile.github },
              { icon: Linkedin, label: "LinkedIn", value: "View Profile", href: profile.linkedin },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                data-cursor-hover
                className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-primary/30"
              >
                <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block font-mono text-xs uppercase tracking-wider text-ink-muted">
                    {label}
                  </span>
                  <span className="block text-sm text-ink">{value}</span>
                </span>
              </a>
            ))}

            <div className="glass overflow-hidden rounded-xl">
              <div className="flex aspect-video w-full items-center justify-center bg-white/[0.02] text-center">
                <div>
                  <MapPin className="mx-auto mb-2 text-primary" size={22} />
                  <p className="font-mono text-xs text-ink-muted">
                    Google Maps embed placeholder
                  </p>
                  <p className="font-mono text-xs text-ink-muted">{profile.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass-strong space-y-5 rounded-2xl p-8 shadow-card"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Name
                </label>
                <input
                  name="user_name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary/50 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-muted">
                Subject
              </label>
              <input
                name="subject"
                required
                placeholder="What's this about?"
                className="w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink-muted">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the opportunity or project..."
                className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary/50 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              data-cursor-hover
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta-gradient px-6 py-3.5 font-mono text-sm font-semibold text-bg shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-60"
            >
              <Send size={16} />
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-center text-sm text-primary">
                Message sent — thank you! I&apos;ll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-sm text-accent">
                Add your EmailJS keys in .env.local to enable this form.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
