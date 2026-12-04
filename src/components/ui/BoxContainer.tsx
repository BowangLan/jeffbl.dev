"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { BoxLoading } from "./BoxLoading";
import type { BoxLoadingState } from "@/lib/boxLoadingVariants";

type BoxSize =
  | { size?: "fit"; width?: never; height?: never }
  | { size: "fixed"; width: number; height: number };

export type BoxContainerProps = BoxSize & {
  children?: ReactNode;
  corner?: "diagonal" | "dot";
  loading?: BoxLoadingState | "none";
  className?: string;
};

// Match GlobalFrame: a 24px diagonal, 1px strokes, and 3px dots.
const cornerLeg = 24 / Math.SQRT2;
const corners = [
  "left-0 top-0",
  "right-0 top-0 rotate-90",
  "right-0 bottom-0 rotate-180",
  "left-0 bottom-0 rotate-270",
];
const transition = {
  duration: 0.28,
  ease: [0.215, 0.61, 0.355, 1] as const,
};

export function BoxContainer({
  children,
  corner = "diagonal",
  loading = "none",
  className,
  ...dimensions
}: BoxContainerProps) {
  const reduceMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentSize, setContentSize] = useState<{ width: number; height: number } | null>(null);
  const fixed = dimensions.size === "fixed";
  const busy = loading !== "none";
  const leg = corner === "diagonal" ? cornerLeg : 0;
  const motionTransition = reduceMotion ? { duration: 0 } : transition;

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content || fixed) return;

    // Observe natural content size, independently of the animated outer box.
    // The same children remain mounted in both sizing modes.
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0];
      const next = { width: box.inlineSize, height: box.blockSize };
      setContentSize((previous) =>
        previous?.width === next.width && previous.height === next.height ? previous : next,
      );
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [fixed]);

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={false}
        // Animate dimensions deliberately: layout scaling would distort the frame
        // and its content. ResizeObserver only measures natural content in fit mode.
        animate={{
          width: fixed ? dimensions.width : contentSize?.width ?? "auto",
          height: fixed ? dimensions.height : contentSize?.height ?? "auto",
        }}
        transition={motionTransition}
        className={cn("relative isolate box-border w-fit shrink-0", className)}
        data-corner={corner}
        data-size={dimensions.size ?? "fit"}
        data-loading={loading}
        aria-busy={busy}
      >
        <m.div initial={false} animate={{ opacity: busy ? 0.25 : 1 }} transition={motionTransition} aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Animate real geometry so strokes and dots never scale during resizing. */}
          <m.div initial={false} animate={{ clipPath: `inset(0px ${leg}px)` }} transition={motionTransition} className="absolute inset-x-0 top-0 border-t border-solid border-border" />
          <m.div initial={false} animate={{ clipPath: `inset(${leg}px 0px)` }} transition={motionTransition} className="absolute inset-y-0 right-0 border-r border-solid border-border" />
          <m.div initial={false} animate={{ clipPath: `inset(0px ${leg}px)` }} transition={motionTransition} className="absolute inset-x-0 bottom-0 border-b border-solid border-border" />
          <m.div initial={false} animate={{ clipPath: `inset(${leg}px 0px)` }} transition={motionTransition} className="absolute inset-y-0 left-0 border-l border-solid border-border" />
          {corners.map((position) => (
            <svg
              key={position}
              className={`absolute overflow-visible ${position}`}
              width={cornerLeg}
              height={cornerLeg}
              viewBox={`0 0 ${cornerLeg} ${cornerLeg}`}
              fill="none"
            >
              <m.path
                initial={false}
                animate={{ d: `M0 ${leg}L${leg} 0`, opacity: corner === "diagonal" ? 1 : 0 }}
                transition={motionTransition}
                className="stroke-border"
                strokeWidth="1"
                strokeDasharray="1 3"
                strokeLinecap="round"
              />
              <m.circle initial={false} animate={{ cx: 0, cy: leg }} transition={motionTransition} r="1.5" className="fill-foreground" />
              <m.circle initial={false} animate={{ cx: leg, cy: 0 }} transition={motionTransition} r="1.5" className="fill-foreground" />
            </svg>
          ))}
        </m.div>
        <m.div initial={false} animate={{ opacity: busy ? 0 : 1 }} transition={motionTransition} inert={busy} aria-hidden={busy} className={cn("h-full w-full", fixed ? "overflow-auto" : "overflow-hidden")}>
          <div ref={contentRef} className={cn("box-border p-8", fixed ? "w-full" : "w-max")}>
            {children}
          </div>
        </m.div>
        <AnimatePresence>
          {busy && <BoxLoading key={loading} state={loading} corner={corner} />}
        </AnimatePresence>
        <m.div initial={false} animate={{ opacity: busy ? 1 : 0 }} transition={motionTransition} className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
          <span className="text-xs tracking-widest text-muted-foreground">Loading</span>
        </m.div>
      </m.div>
      <span role="status" className="sr-only">{busy ? "Loading" : ""}</span>
    </LazyMotion>
  );
}
