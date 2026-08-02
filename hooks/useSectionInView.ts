"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref to attach to a section and a boolean that flips true
 * the first time the section crosses ~40% into the viewport.
 * Used to trigger one-shot entrance animations (lattice draw, headline reveal).
 */
export function useSectionInView<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
