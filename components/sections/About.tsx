"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="A frontend engineer who thinks in data."
          description={profile.bio}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 relative aspect-[4/5] rounded-3xl overflow-hidden glass-border-gradient"
          >
            <Image
              src="/images/about-me0.png"
              alt={profile.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </motion.div>

          <GlassCard className="md:col-span-3" strong>
            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {profile.quickFacts.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <dt className="text-xs uppercase tracking-[0.15em] text-muted-2">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-base font-medium">{fact.value}</dd>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <dt className="text-xs uppercase tracking-[0.15em] text-muted-2">
                  Location
                </dt>
                <dd className="mt-1.5 text-base font-medium">{profile.location}</dd>
              </motion.div>
            </dl>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
