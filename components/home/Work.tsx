"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DeviceShowcase } from "@/components/ui/DeviceShowcase";
import { filterLabels, projectFilters, projects, type Project, type ProjectFilter } from "@/data";
import styles from "./Work.module.css";

type Filter = "All" | ProjectFilter;

const ease = [0.22, 1, 0.36, 1] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const caseHref = `/work/${project.slug}`;
  return (
    <motion.article
      layout="position"
      className={`${styles.row} project-hover`}
      data-flip={index % 2 === 1 || undefined}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease }}
    >
      <Link href={caseHref} className={styles.media} tabIndex={-1} aria-hidden="true">
        {project.media && <DeviceShowcase media={project.media} tone={project.tone} />}
      </Link>

      <div className={styles.body}>
        <p className={styles.kind}>
          {project.kind}
          {project.role && <span className={styles.role}>{project.role}</span>}
        </p>
        <h3 className={styles.title}>
          <Link href={caseHref}>{project.title}</Link>
        </h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.stack} aria-label="Stack">
          {project.stack.slice(0, 6).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
        <div className={styles.links}>
          <Link href={caseHref} className="btn">
            Read the case study
          </Link>
          {project.links.live && (
            <a href={project.links.live} className="btn btn-quiet" target="_blank" rel="noopener noreferrer">
              {project.links.liveLabel ?? "Visit the live site"}
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function MoreRow({ project }: { project: Project }) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.35, ease }}
    >
      <Link href={`/work/${project.slug}`} className={styles.moreRow}>
        <span className={styles.moreTitle}>{project.title}</span>
        <span className={styles.moreTagline}>{project.tagline}</span>
        <span className={styles.moreStack}>{project.stack.slice(0, 3).join(", ")}</span>
        <span className={styles.moreKind}>{project.kind}</span>
      </Link>
    </motion.li>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter],
  );
  const featured = visible.filter((p) => p.media);
  const more = visible.filter((p) => !p.media);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { All: projects.length, Live: 0, AI: 0, "Next.js": 0, Backend: 0 };
    for (const p of projects) for (const f of p.filters) c[f] += 1;
    return c;
  }, []);

  const options: Filter[] = ["All", ...projectFilters];

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <div className={styles.head}>
          <div className="section-head">
            <h2 id="work-title" className="section-title">
              Selected work
            </h2>
            <p className="section-intro">
              Live products, client sites and the projects I’m learning on, with what I built on each.
            </p>
          </div>

          <LayoutGroup id="work-filter">
            <div className={styles.filters} role="group" aria-label="Filter projects">
              {options.map((option) => {
                const active = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    className={styles.filter}
                    aria-pressed={active}
                    onClick={() => setFilter(option)}
                  >
                    {active && (
                      <motion.span
                        layoutId="filter-active"
                        className={styles.filterPill}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className={styles.filterLabel}>
                      {option === "All" ? "All" : filterLabels[option]}
                      <span className={styles.count}>{counts[option]}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>

        <div className={styles.rows}>
          <AnimatePresence mode="popLayout" initial={false}>
            {featured.map((project, i) => (
              <ProjectRow key={project.slug} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence initial={false}>
          {more.length > 0 && (
            <motion.div
              key="more"
              className={styles.more}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h3 className={styles.moreHeading}>More work</h3>
              <ul className={styles.moreList}>
                <AnimatePresence mode="popLayout" initial={false}>
                  {more.map((project) => (
                    <MoreRow key={project.slug} project={project} />
                  ))}
                </AnimatePresence>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
