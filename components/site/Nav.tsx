"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data";
import styles from "./Nav.module.css";

type SectionId = (typeof navItems)[number]["id"];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return;
    }
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    // A section counts as active while it crosses a band just above the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    sections.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  return active;
}

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = useActiveSection(onHome);
  const current: SectionId | null = onHome ? active : pathname.startsWith("/work") ? "work" : null;

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation, Escape, and when the viewport grows past the breakpoint.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const media = window.matchMedia("(min-width: 880px)");
    const onMedia = () => media.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled || undefined}>
      <nav className={styles.bar} aria-label="Main">
        <Link href="/" className={styles.brand} aria-label={`${profile.name}, home`}>
          <span className={styles.mark} aria-hidden="true">
            DS
          </span>
          <span className={styles.brandName}>{profile.name}</span>
        </Link>

        <LayoutGroup id="nav">
          <ul className={styles.links}>
            {navItems.map((item) => {
              const isActive = current === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className={styles.activePill}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className={styles.linkLabel}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </LayoutGroup>

        <Link href="/#contact" className={`btn btn-primary ${styles.cta}`}>
          Contact
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
        </button>

        <motion.span className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className={styles.sheet}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul
              className={styles.sheetLinks}
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {[...navItems, { label: "Contact", href: "/#contact", id: "contact" } as const].map((item) => (
                <motion.li
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <Link href={item.href} className={styles.sheetLink} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <p className={styles.sheetMeta}>
              {profile.email}
              <br />
              {profile.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
