"use client";

import { MotionConfig } from "motion/react";

/**
 * App-wide client providers. MotionConfig makes every Motion animation honour the
 * visitor's reduced-motion setting.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
