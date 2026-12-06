import { LocalTime } from "@/components/ui/LocalTime";
import { process, profile } from "@/data";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <h2 id="about-title" className="section-title">
            About
          </h2>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className={styles.bio}>
              {paragraph}
            </p>
          ))}

          <dl className={styles.facts}>
            <div>
              <dt>Based in</dt>
              <dd>
                {profile.location}, where it’s <LocalTime className={styles.time} /> ({profile.timeZoneLabel})
              </dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>
                {profile.education.degree}, {profile.education.schoolShort}, {profile.education.period}
              </dd>
            </div>
            <div>
              <dt>Looking for</dt>
              <dd>Remote, full-time engineering roles where AI is central to the work</dd>
            </div>
          </dl>
        </div>

        <div className={styles.processWrap}>
          <h3 className={styles.processTitle}>How I work</h3>
          <ol className={styles.process}>
            {process.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
