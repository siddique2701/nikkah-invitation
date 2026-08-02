"use client";

import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm tracking-widest2 uppercase font-body transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const variants = {
  primary: "bg-brass text-ink hover:bg-brass-light active:scale-[0.98]",
  ghost:
    "border border-brass/60 text-brass hover:bg-brass/10 active:scale-[0.98]",
};

interface CommonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };
type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

export default function Button(props: ButtonAsButton | ButtonAsAnchor) {
  const { children, variant = "primary", className, ...rest } = props;

  if (props.as === "a") {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        className={cn(baseStyles, variants[variant], className)}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
