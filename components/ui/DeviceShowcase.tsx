"use client";

import { motion } from "motion/react";
import type { CSSProperties } from "react";
import type { ProjectMedia } from "@/data";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { PointerGlow } from "./PointerGlow";
import styles from "./DeviceShowcase.module.css";

interface DeviceShowcaseProps {
  media: ProjectMedia;
  tone?: string;
  size?: "row" | "hero";
  priority?: boolean;
}

/**
 * A project's desktop screenshot with its phone view overlapping the corner, on a tinted
 * stage. It wipes into view once as it enters the viewport, and a light follows the pointer.
 */
export function DeviceShowcase({ media, tone = "#0e7a55", size = "row", priority }: DeviceShowcaseProps) {
  const desktopSizes =
    size === "hero" ? "(min-width: 1100px) 880px, 92vw" : "(min-width: 1100px) 700px, (min-width: 880px) 58vw, 92vw";

  return (
    <motion.div
      className={styles.stage}
      data-size={size}
      data-has-phone={media.phone ? "" : undefined}
      style={{ "--tone": tone } as CSSProperties}
      initial={{ clipPath: "inset(6% 6% 6% 6% round 22px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <BrowserFrame
        src={media.desktop}
        alt={media.alt}
        address={media.address}
        sizes={desktopSizes}
        priority={priority}
        className={styles.desktop}
      />
      {media.phone && (
        <PhoneFrame
          src={media.phone}
          alt={`${media.alt} (phone layout)`}
          sizes="(min-width: 880px) 170px, 28vw"
          priority={priority}
          className={styles.phone}
        />
      )}
      <PointerGlow className={styles.spot} />
    </motion.div>
  );
}
