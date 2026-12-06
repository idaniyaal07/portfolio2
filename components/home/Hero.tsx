"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Github, Linkedin } from "lucide-react";
import { BrowserFrame } from "@/components/ui/Frames";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { getProject, profile, type Project } from "@/data";
import styles from "./Hero.module.css";

/* Timeline of the opening sequence, in ms. */
const T = { row1: 650, strike: 1250, type: 1650, charMs: 32 };

type Phase = 0 | 1 | 2 | 3 | 4;

function useDiffSequence(reduced: boolean) {
  const added = profile.diff.added;
  const [phase, setPhase] = useState<Phase>(reduced ? 4 : 0);
  const [typed, setTyped] = useState(reduced ? added.length : 0);

  useEffect(() => {
    if (reduced) {
      setPhase(4);
      setTyped(added.length);
      return;
    }
    const timers = [
      setTimeout(() => setPhase(1), T.row1),
      setTimeout(() => setPhase(2), T.strike),
      setTimeout(() => setPhase(3), T.type),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reduced, added.length]);

  useEffect(() => {
    if (phase !== 3) return;
    if (typed >= added.length) {
      const done = setTimeout(() => setPhase(4), 500);
      return () => clearTimeout(done);
    }
    const next = setTimeout(() => setTyped((n) => n + 1), T.charMs);
    return () => clearTimeout(next);
  }, [phase, typed, added.length]);

  return { phase, typed };
}

function DiffBlock({ phase, typed }: { phase: Phase; typed: number }) {
  const { removed, added } = profile.diff;
  return (
    <div className={styles.diff} data-phase={phase} aria-hidden="true">
      <div className={styles.diffHead}>
        <span>role.md</span>
        <span className={styles.diffStat}>
          <span className={styles.statAdd}>+1</span> <span className={styles.statDel}>−1</span>
        </span>
      </div>
      <div className={styles.row} data-kind="removed" data-on={phase >= 1 || undefined} data-struck={phase >= 2 || undefined}>
        <span className={styles.num}>1</span>
        <span className={styles.sign}>{phase >= 2 ? "−" : " "}</span>
        <span className={styles.text}>{removed}</span>
      </div>
      <div className={styles.row} data-kind="added" data-on={phase >= 3 || undefined}>
        <span className={styles.num}>1</span>
        <span className={styles.sign}>{phase >= 3 ? "+" : " "}</span>
        <span className={styles.text}>
          {added.slice(0, typed)}
          {phase === 3 && <span className={styles.caret} />}
          {/* Reserve the line's full width so nothing reflows while typing. */}
          <span className={styles.ghost}>{added.slice(typed)}</span>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ the fan */

const fanSlugs = ["supersaver", "market-thrive", "crawlty"] as const;
const fanLayout = [
  { depth: 10, rest: { rotate: 6, x: "0%", y: "0%" }, spread: { rotate: 9, x: "6%", y: "-5%" } },
  { depth: 18, rest: { rotate: -5, x: "0%", y: "0%" }, spread: { rotate: -8, x: "-6%", y: "-1%" } },
  { depth: 28, rest: { rotate: 1.5, x: "0%", y: "0%" }, spread: { rotate: 2.5, x: "3%", y: "6%" } },
];

function FanCard({
  project,
  index,
  px,
  py,
  spread,
  intro,
}: {
  project: Project;
  index: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  spread: boolean;
  intro: boolean;
}) {
  const layout = fanLayout[index];
  const x = useTransform(px, (v) => v * layout.depth);
  const y = useTransform(py, (v) => v * layout.depth * 0.7);
  const target = spread ? layout.spread : layout.rest;
  if (!project.media) return null;

  return (
    <motion.div className={styles.fanSlot} data-slot={index} style={{ x, y }}>
      <motion.div
        initial={intro ? { opacity: 0, y: 70, rotate: 0, scale: 0.96 } : false}
        animate={{ opacity: 1, y: target.y, x: target.x, rotate: target.rotate, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 18,
          delay: intro ? 0.55 + index * 0.14 : 0,
        }}
      >
        <Link
          href={`/work/${project.slug}`}
          className={styles.fanLink}
          aria-label={`${project.title}: read the case study`}
        >
          <BrowserFrame
            src={project.media.desktop}
            alt=""
            address={project.media.address}
            sizes="(min-width: 1100px) 520px, 80vw"
            priority={index === 2}
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}

function Fan({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spread, setSpread] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 80, damping: 20, mass: 0.6 });
  const py = useSpring(rawY, { stiffness: 80, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rawX, rawY]);

  const cards = fanSlugs.map((slug) => getProject(slug)).filter((p): p is Project => Boolean(p));

  return (
    <div
      ref={ref}
      className={styles.fan}
      onPointerEnter={() => setSpread(true)}
      onPointerLeave={() => setSpread(false)}
      onFocus={() => setSpread(true)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setSpread(false);
      }}
    >
      {cards.map((project, i) => (
        <FanCard key={project.slug} project={project} index={i} px={px} py={py} spread={spread} intro={!reduced} />
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------- hero */

export function Hero() {
  const reduced = Boolean(useReducedMotion());
  const { phase, typed } = useDiffSequence(reduced);
  const settled = phase >= 3;

  const rise = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <motion.p
            className={styles.status}
            initial={reduced ? false : "hidden"}
            animate="show"
            variants={rise}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.statusDot} aria-hidden="true" />
            {profile.availability}, based in Lahore
          </motion.p>

          <motion.h1
            id="hero-name"
            className={styles.name}
            initial={reduced ? false : "hidden"}
            animate="show"
            variants={rise}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.name}
          </motion.h1>

          <p className="visually-hidden">Previously a frontend developer, now an {profile.diff.added.toLowerCase()}</p>
          <DiffBlock phase={phase} typed={typed} />

          <motion.p
            className={styles.lead}
            initial={reduced ? false : "hidden"}
            animate={settled ? "show" : "hidden"}
            variants={rise}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.lead}
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={reduced ? false : "hidden"}
            animate={settled ? "show" : "hidden"}
            variants={rise}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#work" className="btn btn-primary">
              See selected work
            </a>
            <CopyEmailButton />
            <span className={styles.socials}>
              <a className="icon-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" />
                <span className="visually-hidden">LinkedIn</span>
              </a>
              <a className="icon-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                <span className="visually-hidden">GitHub</span>
              </a>
            </span>
          </motion.div>
        </div>

        <Fan reduced={reduced} />
      </div>
    </section>
  );
}
