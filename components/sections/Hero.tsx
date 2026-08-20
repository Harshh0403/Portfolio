"use client";

import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { HeroVisual } from "@/components/three/HeroVisual";
import { useRichInteractions } from "@/lib/hooks";
import { profile } from "@/lib/data";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type MouseEvent } from "react";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const richInteractions = useRichInteractions();

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(38);
  const springSpotX = useSpring(spotX, { stiffness: 60, damping: 20 });
  const springSpotY = useSpring(spotY, { stiffness: 60, damping: 20 });
  const spotlight = useTransform(
    [springSpotX, springSpotY],
    ([sx, sy]) =>
      `radial-gradient(520px circle at ${sx}% ${sy}%, rgba(78,225,255,0.10), transparent 70%)`
  );

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (!richInteractions || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  const [firstName, lastName] = profile.name.split(" ");

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24"
    >
      <AuroraBackground />
      <div className="absolute inset-0 -z-0">
        <HeroVisual />
      </div>
      {richInteractions && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-6xl w-full px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
          Available for work
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-[0.95]"
        >
          <ScrambleText text={firstName} delay={400} />{" "}
          <ScrambleText text={lastName} delay={550} className="gradient-text" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-lg md:text-xl text-muted leading-relaxed"
        >
          {profile.role} — {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#projects" variant="primary">
            View work
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Get in touch
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
      </motion.div>
    </section>
  );
}
