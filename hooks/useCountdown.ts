"use client";

import { useEffect, useState } from "react";

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function diffToParts(diffMs: number): CountdownParts {
  const isPast = diffMs <= 0;
  const abs = Math.max(0, diffMs);
  const totalSeconds = Math.floor(abs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isPast };
}

/**
 * Live countdown to a target ISO datetime.
 * Ticks once per second; safe for SSR (renders zeros until mounted).
 */
export function useCountdown(targetIso: string): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() =>
    diffToParts(0)
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(targetIso).getTime();

    const tick = () => {
      setParts(diffToParts(target - Date.now()));
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  if (!mounted) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }
  return parts;
}
