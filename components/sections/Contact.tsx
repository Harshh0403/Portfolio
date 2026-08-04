"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { profile } from "@/lib/data";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="relative py-28 md:py-36 overflow-hidden">
      <AuroraBackground className="opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something."
          description="Open to frontend roles, freelance projects, and interesting problems. Reach out directly, or send a note below."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-5">
          <GlassCard strong className="md:col-span-2 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-2">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 block text-lg font-medium hover:text-accent-blue transition-colors"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-2">Phone</p>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="mt-1 block text-lg font-medium hover:text-accent-blue transition-colors"
                >
                  {profile.phone}
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-muted-2">Location</p>
                <p className="mt-1 text-lg font-medium">{profile.location}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-strong px-4 py-2 text-sm text-muted hover:text-foreground hover:border-accent-blue/50 transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </GlassCard>

          <GlassCard strong className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-xs uppercase tracking-[0.15em] text-muted-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-accent-blue/60 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs uppercase tracking-[0.15em] text-muted-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-accent-blue/60 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-[0.15em] text-muted-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-accent-blue/60 transition-colors resize-none"
                  placeholder="What are you looking to build?"
                />
              </div>

              <div className="flex items-center gap-4">
                <MagneticButton variant="primary">
                  {status === "sending" ? "Sending…" : "Send message"}
                </MagneticButton>
                {status === "sent" && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-accent-cyan"
                  >
                    Message sent — thanks!
                  </motion.span>
                )}
                {status === "error" && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-muted"
                  >
                    {errorMsg || "Couldn't send."} Email me directly instead.
                  </motion.span>
                )}
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
