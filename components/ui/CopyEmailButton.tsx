"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data";

interface CopyEmailButtonProps {
  className?: string;
  label?: string;
}

/** Copies the email address and confirms it in place; falls back to opening the mail app. */
export function CopyEmailButton({ className = "btn", label = "Copy email" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <button type="button" className={className} onClick={copy} data-copied={copied || undefined}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "done" : "idle"}
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.18 }}
          style={{ display: "inline-flex" }}
          aria-hidden="true"
        >
          {copied ? <Check /> : <Copy />}
        </motion.span>
      </AnimatePresence>
      <span>{copied ? "Email copied" : label}</span>
      <span className="visually-hidden" aria-live="polite">
        {copied ? `${profile.email} copied to your clipboard` : ""}
      </span>
    </button>
  );
}
