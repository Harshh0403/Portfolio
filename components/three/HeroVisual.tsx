"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const GradientOrb = dynamic(
  () => import("./GradientOrb").then((m) => m.GradientOrb),
  { ssr: false }
);

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => {
    window.removeEventListener("resize", callback);
    media.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isSmallScreen = window.innerWidth < 640;
  return !reducedMotion && !isSmallScreen;
}

function getServerSnapshot() {
  return false;
}

export function HeroVisual() {
  const canRender3d = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (!canRender3d) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-64 w-64 rounded-full bg-gradient-to-br from-accent-blue/40 via-accent-violet/30 to-accent-cyan/20 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 blur-[2px]"
      style={{
        maskImage:
          "radial-gradient(closest-side, black 0%, black 35%, transparent 70%)",
        WebkitMaskImage:
          "radial-gradient(closest-side, black 0%, black 35%, transparent 70%)",
      }}
    >
      <GradientOrb />
    </div>
  );
}
