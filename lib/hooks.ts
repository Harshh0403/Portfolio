"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const pointerMedia = window.matchMedia("(pointer: fine)");
  const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
  pointerMedia.addEventListener("change", callback);
  motionMedia.addEventListener("change", callback);
  return () => {
    pointerMedia.removeEventListener("change", callback);
    motionMedia.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return false;
}

/** True only for a fine-pointer (mouse) device with no reduced-motion preference. */
export function useRichInteractions() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
