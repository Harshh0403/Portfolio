"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education, experience } from "@/lib/data";
import { motion } from "framer-motion";

function TimelineItem({
  period,
  title,
  org,
  points,
  index,
}: {
  period: string;
  title: string;
  org: string;
  points?: string[];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-8 pb-12 last:pb-0 border-l border-border"
    >
      <span className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-accent-blue shadow-[0_0_12px_rgba(91,140,255,0.8)]" />
      <span className="text-xs uppercase tracking-[0.15em] text-muted-2">{period}</span>
      <h3 className="mt-2 text-xl font-semibold">{title}</h3>
      <p className="text-sm text-muted">{org}</p>
      {points && (
        <ul className="mt-4 space-y-2">
          {points.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm text-muted leading-relaxed">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="What I've been building."
          description="Real projects, shipped end-to-end — from schema to interface."
        />

        <div className="mt-14 grid gap-16 md:grid-cols-2">
          <div>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.15em] text-muted-2">
              Work
            </h3>
            {experience.map((item, i) => (
              <TimelineItem key={item.title} {...item} index={i} />
            ))}
          </div>

          <div>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.15em] text-muted-2">
              Education
            </h3>
            {education.map((item, i) => (
              <TimelineItem key={item.title} {...item} index={i} />
            ))}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-2"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-muted-2">
                Certifications
              </h3>
              <GlassCard className="p-5">
                {certifications.map((cert) => (
                  <div key={cert.name} className="flex flex-col gap-1">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:text-accent-blue transition-colors"
                    >
                      {cert.name}
                    </a>
                    <span className="text-xs text-muted">
                      {cert.issuer} — {cert.date}
                    </span>
                  </div>
                ))}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
