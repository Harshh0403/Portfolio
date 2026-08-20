"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/lib/data";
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
              transition={{
                duration: 0.7,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard>
                <GlassCard
                  strong
                  className="grid md:grid-cols-2 gap-8 items-center overflow-hidden"
                >
                  <div
                    className={`relative aspect-video rounded-2xl overflow-hidden group ${
                      i % 2 === 1 ? "md:order-2" : ""
                    }`}
                  >
                    {project.image ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 45vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                      </>
                    ) : project.liveUrl ? (
                      <div className="absolute inset-0 bg-white">
                        <iframe
                          src={project.liveUrl}
                          title={`${project.name} live preview`}
                          loading="lazy"
                          sandbox="allow-scripts allow-same-origin"
                          className="pointer-events-none w-[400%] h-[400%] origin-top-left scale-[0.25] border-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-muted">
                          Live preview
                        </span>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent-blue/20 via-accent-violet/15 to-accent-cyan/10">
                        <span className="text-4xl font-semibold tracking-tight text-foreground/30">
                          {project.name}
                        </span>
                      </div>
                    )}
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
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
