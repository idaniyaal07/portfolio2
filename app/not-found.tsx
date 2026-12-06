import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={`container ${styles.wrap}`}>
      <p className={styles.code} aria-hidden="true">
        <span className={styles.minus}>−</span> 404
      </p>
      <h1 className={styles.title}>This page doesn’t exist.</h1>
      <p className={styles.body}>The link may be old, or the address may have a typo.</p>
      <Link href="/" className="btn btn-primary">
        Go to the homepage
      </Link>
    </section>
  );
}
