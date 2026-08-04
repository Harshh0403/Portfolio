"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile, projects } from "@/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="A few products I've taken from idea to a working, deployed system."
        />

        <div className="mt-14 flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard
                strong
                className="grid md:grid-cols-2 gap-8 items-center overflow-hidden"
              >
                <div
                  className={`relative aspect-video rounded-2xl overflow-hidden group ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-[0.15em] text-accent-blue">
                    {project.tagline}
                  </span>
                  <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-muted leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-strong px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-foreground underline decoration-accent-blue/50 underline-offset-4 hover:decoration-accent-blue transition-colors"
                      >
                        Visit live site →
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-muted hover:text-foreground transition-colors"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.a
            href={profile.socials.find((s) => s.label === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group flex items-center justify-between rounded-3xl glass p-8 transition-colors hover:border-border-strong"
          >
            <div>
              <h3 className="text-xl font-semibold">More on GitHub</h3>
              <p className="mt-1 text-sm text-muted">
                Smaller builds, experiments, and everything else I ship.
              </p>
            </div>
            <span className="text-2xl transition-transform group-hover:translate-x-1.5">
              →
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
