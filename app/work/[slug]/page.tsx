import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { DeviceShowcase } from "@/components/ui/DeviceShowcase";
import { getProject, projects } from "@/data";
import styles from "./page.module.css";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title}: ${project.tagline}`,
      description: project.summary,
      images: project.media ? [{ url: project.media.desktop, alt: project.media.alt }] : undefined,
    },
  };
}

/* Identifiers from the write-ups that read better as code. */
const CODE_TOKENS =
  /(useReducer|useMemo|getPeriodBounds|computeTrend|100dvh|next\/image|BlogCard|translateX|cubic-bezier|listbox)/g;

function withCode(text: string) {
  return text.split(CODE_TOKENS).map((part, i) =>
    i % 2 === 1 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>,
  );
}

export default async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className={styles.page}>
      <header className={`container ${styles.header}`}>
        <Link href="/#work" className={styles.back}>
          <ArrowLeft aria-hidden="true" />
          All work
        </Link>

        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.tagline}>{project.tagline}</p>

        <div className={styles.intro}>
          <p className={styles.summary}>{project.summary}</p>

          <dl className={styles.meta}>
            <div>
              <dt>Type</dt>
              <dd>{project.kind}</dd>
            </div>
            {project.role && (
              <div>
                <dt>My role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            <div>
              <dt>Stack</dt>
              <dd>
                <ul className={styles.stack}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        {(project.links.live || project.links.source) && (
          <div className={styles.actions}>
            {project.links.live && (
              <a href={project.links.live} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                {project.links.liveLabel ?? "Visit the live site"}
                <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.links.source && (
              <a href={project.links.source} className="btn" target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                View the source
              </a>
            )}
          </div>
        )}
      </header>

      {project.media && (
        <div className={`container ${styles.media}`}>
          <DeviceShowcase media={project.media} tone={project.tone} size="hero" priority />
          {project.note && <p className={styles.note}>{project.note}</p>}
        </div>
      )}

      <div className={`container ${styles.content}`}>
        {project.sections.map((section) => (
          <section key={section.heading} className={styles.block}>
            <h2 className={styles.blockTitle}>{section.heading}</h2>
            <ul className={styles.items}>
              {section.items.map((item) => (
                <li key={item}>{withCode(item)}</li>
              ))}
            </ul>
          </section>
        ))}
        {!project.media && project.note && <p className={styles.note}>{project.note}</p>}
      </div>

      <nav className={`container ${styles.nextWrap}`} aria-label="Next project">
        <Link href={`/work/${next.slug}`} className={styles.next}>
          <span className={styles.nextLabel}>Next project</span>
          <span className={styles.nextTitle}>{next.title}</span>
          <span className={styles.nextTagline}>{next.tagline}</span>
        </Link>
      </nav>
    </article>
  );
}
