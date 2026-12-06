"use client";

import { useEffect, useRef } from "react";

/**
 * A soft light that follows the pointer across its parent element. It only writes two CSS
 * custom properties per animation frame, so the effect costs almost nothing.
 */
export function PointerGlow({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const host = glow?.parentElement;
    if (!glow || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = host.getBoundingClientRect();
        glow.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
        glow.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
        glow.style.opacity = "1";
      });
    };
    const onLeave = () => {
      glow.style.opacity = "0";
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}
