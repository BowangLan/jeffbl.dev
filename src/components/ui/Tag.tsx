"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export type TagProps = Omit<HTMLMotionProps<"span">, "children"> & {
  children?: ReactNode;
};

const edgeClips = {
  left: {
    rest: { clipPath: "inset(0px calc(100% - 1px) 0px 0px)" },
    hover: { clipPath: "inset(0px calc(0% - 0px) 0px 0px)" },
  },
  right: {
    rest: { clipPath: "inset(0px 0px 0px calc(100% - 1px))" },
    hover: { clipPath: "inset(0px 0px 0px calc(0% - 0px))" },
  },
  top: {
    rest: { clipPath: "inset(0px 0px calc(100% - 1px) 0px)" },
    hover: { clipPath: "inset(0px 0px calc(0% - 0px) 0px)" },
  },
  bottom: {
    rest: { clipPath: "inset(calc(100% - 1px) 0px 0px 0px)" },
    hover: { clipPath: "inset(calc(0% - 0px) 0px 0px 0px)" },
  },
};

const corners = [
  { position: "top-0 left-0", horizontal: "left", vertical: "top" },
  { position: "top-0 right-0", horizontal: "right", vertical: "top" },
  { position: "bottom-0 left-0", horizontal: "left", vertical: "bottom" },
  { position: "bottom-0 right-0", horizontal: "right", vertical: "bottom" },
] as const;

export function Tag({ className, children, ...props }: TagProps) {
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.2, ease: "easeOut" as const };

  return (
    <motion.span
      initial="rest"
      animate="rest"
      whileHover="hover"
      className={cn(
        "relative inline-flex cursor-default select-none items-center gap-1 border border-neutral-700 text-[13px]/normal px-2 py-1 text-neutral-400 transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute -inset-px">
        {corners.map(({ position, horizontal, vertical }) => (
          <span key={position} className={cn("absolute h-[calc(50%+0.5px)] w-[calc(50%+0.5px)]", position)}>
            <motion.span
              className={cn("absolute h-px w-full bg-foreground", position)}
              variants={edgeClips[horizontal]}
              transition={transition}
            />
            <motion.span
              className={cn("absolute h-full w-px bg-foreground", position)}
              variants={edgeClips[vertical]}
              transition={transition}
            />
          </span>
        ))}
      </span>
    </motion.span>
  );
}
