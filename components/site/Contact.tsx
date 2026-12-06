import { Github, Linkedin, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { LocalTime } from "@/components/ui/LocalTime";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { profile } from "@/data";
import styles from "./Contact.module.css";

export function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className={styles.band} aria-labelledby="contact-title">
      <PointerGlow className={styles.glow} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.lead}>
          <h2 id="contact-title" className={styles.title}>
            Building something with AI at its core? I’d like to help.
          </h2>
          <p className={styles.intro}>
            Email is the quickest way to reach me. I’m open to remote, full-time roles.
          </p>
        </div>

        <div className={styles.emailRow}>
          <a href={`mailto:${profile.email}`} className={styles.email}>
            <Mail aria-hidden="true" />
            <span>{profile.email}</span>
          </a>
          <CopyEmailButton className={`btn ${styles.copy}`} />
        </div>

        <dl className={styles.details}>
          <div>
            <dt>Local time in Lahore</dt>
            <dd>
              <LocalTime className={styles.time} /> <span className={styles.tz}>{profile.timeZoneLabel}</span>
            </dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>{profile.availability}</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd className={styles.socials}>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" />
                LinkedIn
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" />
                GitHub
              </a>
            </dd>
          </div>
        </dl>

        <footer className={styles.footer}>
          <p>
            © {year} {profile.name}
          </p>
          <p>Built with Next.js and Motion.</p>
          <a href="#top" className={styles.top}>
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
