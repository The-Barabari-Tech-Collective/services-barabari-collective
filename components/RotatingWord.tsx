"use client";

import { useEffect, useState } from "react";

/**
 * The first word is in the server-rendered HTML, so search engines and
 * link previews read a complete headline. Rotation starts after hydration
 * and is skipped for visitors who prefer reduced motion.
 */
export function RotatingWord({ words, intervalMs = 3000 }: { words: string[]; intervalMs?: number }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setVisible(true);
      }, 200);
    }, intervalMs);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, [words.length, intervalMs]);

  return (
    <span className={`hero-rotating-inline${visible ? "" : " is-hidden"}`}>{words[index]}</span>
  );
}
