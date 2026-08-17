"use client";

import { MotionConfig } from "motion/react";

// `reducedMotion="user"` makes every motion component in the tree respect
// the OS-level prefers-reduced-motion setting automatically, without each
// component needing its own check.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
