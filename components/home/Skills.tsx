"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getProject, skillGroups, type Project, type Skill } from "@/data";
import styles from "./Skills.module.css";

const allSkills = skillGroups.flatMap((g) => g.skills);
const defaultSkill = allSkills.find((s) => s.name === "Next.js") ?? allSkills[0];

function usedInProjects(skill: Skill): Project[] {
  return (skill.usedIn ?? []).map((slug) => getProject(slug)).filter((p): p is Project => Boolean(p));
}

export function Skills() {
  const [selected, setSelected] = useState<Skill>(defaultSkill);
  const panelRef = useRef<HTMLElement>(null);
  const used = usedInProjects(selected);

  function select(skill: Skill) {
    setSelected(skill);
    // On narrow screens the panel sits below the list; bring it into view.
    if (window.matchMedia("(max-width: 979px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    }
  }

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <h2 id="skills-title" className="section-title">
            Skills, and where I’ve used them
          </h2>
          <p className="section-intro">Pick a skill to see the projects behind it.</p>
        </div>

        <div className={styles.layout}>
          <div className={styles.groups}>
            {skillGroups.map((group) => (
              <div key={group.name} className={styles.group}>
                <h3 className={styles.groupName}>{group.name}</h3>
                <ul className={styles.skills}>
                  {group.skills.map((skill) => {
                    const active = skill.name === selected.name;
                    const count = skill.usedIn?.length ?? 0;
                    return (
                      <li key={skill.name}>
                        <button
                          type="button"
                          className={styles.skill}
                          aria-pressed={active}
                          aria-controls="skill-detail"
                          onClick={() => select(skill)}
                        >
                          {skill.name}
                          {count > 0 && <span className={styles.badge}>{count}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <aside id="skill-detail" ref={panelRef} className={styles.panel} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className={styles.panelName}>{selected.name}</p>
                {used.length > 0 ? (
                  <>
                    <p className={styles.panelLede}>
                      Used in {used.length} {used.length === 1 ? "project" : "projects"}
                    </p>
                    <ul className={styles.projects}>
                      {used.map((project) => (
                        <li key={project.slug}>
                          <Link href={`/work/${project.slug}`} className={styles.project}>
                            <span className={styles.thumb} style={{ background: project.tone }}>
                              {project.media ? (
                                <Image src={project.media.desktop} alt="" fill sizes="88px" />
                              ) : (
                                <span aria-hidden="true">{project.title.charAt(0)}</span>
                              )}
                            </span>
                            <span className={styles.projectText}>
                              <span className={styles.projectTitle}>{project.title}</span>
                              <span className={styles.projectTagline}>{project.tagline}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {selected.note && <p className={styles.note}>{selected.note}</p>}
                {used.length === 0 && !selected.note && (
                  <p className={styles.note}>
                    Part of my toolkit, though none of the projects on this page lean on it.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
