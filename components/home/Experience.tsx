"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { education, experience, type ExperienceItem } from "@/data";
import styles from "./Experience.module.css";

function Entry({ item, kind }: { item: ExperienceItem; kind: "work" | "education" }) {
  return (
    <li className={styles.entry} data-kind={kind}>
      <span className={styles.node} aria-hidden="true" />
      <div className={styles.entryHead}>
        <h3 className={styles.role}>{item.title}</h3>
        {item.period && <p className={styles.period}>{item.period}</p>}
      </div>
      <p className={styles.org}>
        {item.org}
        {item.detail && <span className={styles.detail}>{item.detail}</span>}
      </p>
      {item.points && (
        <ul className={styles.points}>
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className={`container ${styles.grid}`}>
        <div className="section-head">
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
          <p className="section-intro">Where I’ve worked and studied.</p>
        </div>

        <div ref={ref} className={styles.timeline}>
          <span className={styles.track} aria-hidden="true">
            <motion.span className={styles.trackFill} style={{ scaleY: draw }} />
          </span>
          <ol className={styles.entries}>
            {experience.map((item) => (
              <Entry key={`${item.org}-${item.title}`} item={item} kind="work" />
            ))}
            <Entry item={education} kind="education" />
          </ol>
        </div>
      </div>
    </section>
  );
}
