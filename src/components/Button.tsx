"use client";

import { motion } from "motion/react";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  size?: Size;
};

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:brightness-110",
  secondary:
    "bg-card border border-border text-foreground hover:brightness-110 hover:border-border-hover",
  ghost:
    "text-foreground hover:brightness-110",
};

const SIZE: Record<Size, string> = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-3.5",
};

const EASE_EXPO = [0.22, 1, 0.36, 1] as const;

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12, ease: EASE_EXPO }}
      className={[
        "inline-flex items-center justify-center font-semibold rounded-md",
        "transition-[filter,border-color,background-color] duration-200",
        "select-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none",
        VARIANT[variant],
        SIZE[size],
        className,
      ].join(" ")}
      {...(rest as object)}
    >
      {children}
    </motion.button>
  );
}
