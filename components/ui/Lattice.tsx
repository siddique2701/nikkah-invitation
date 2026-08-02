"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface LatticeProps {
  /** 0..1 — how "assembled" the star appears once drawn */
  progress?: number;
  /** visual variant used by different sections */
  variant?: "default" | "seal" | "frame" | "pin-halo";
  spin?: boolean;
  className?: string;
  size?: number;
}

/**
 * The Gathering Light — signature motif.
 * An eight-point khatam star built from two interlocking squares,
 * drawn stroke-by-stroke with GSAP. Reused across every section at
 * a different `progress`, so the motif visually "completes" as the
 * visitor moves through the invitation, finishing on Countdown.
 */
export default function Lattice({
  progress = 1,
  variant = "default",
  spin = false,
  className,
  size = 240,
}: LatticeProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll<SVGPathElement>("path.lattice-stroke");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length * (1 - progress)}`;
    });

    if (reduceMotion) return;

    gsap.fromTo(
      paths,
      { strokeDashoffset: (i, target) => target.getTotalLength() },
      {
        strokeDashoffset: (i, target) =>
          target.getTotalLength() * (1 - progress),
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.04,
      }
    );
  }, [progress]);

  const strokeColor =
    variant === "seal" ? "#5B2A4D" : variant === "frame" ? "#8E6E3F" : "#B8935A";

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={cn(spin && "animate-spin-slow", className)}
      aria-hidden="true"
    >
      {/* square 1 */}
      <path
        className="lattice-stroke"
        d="M100 20 L180 100 L100 180 L20 100 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.1"
        opacity="0.85"
      />
      {/* square 2, rotated 45deg to form the 8-point star */}
      <path
        className="lattice-stroke"
        d="M100 20 L100 20 L156.6 43.4 L180 100 L156.6 156.6 L100 180 L43.4 156.6 L20 100 L43.4 43.4 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.1"
        opacity="0.6"
      />
      {/* inner octagon */}
      <path
        className="lattice-stroke"
        d="M100 55 L145 70 L145 130 L100 145 L55 130 L55 70 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth="0.8"
        opacity="0.5"
      />
      {/* center point */}
      <circle cx="100" cy="100" r="2.5" fill={strokeColor} opacity="0.9" />
    </svg>
  );
}
