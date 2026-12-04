"use client";

import { useEffect, useRef } from "react";
import type { BoxLoadingState } from "@/lib/boxLoadingVariants";
import { animate, m, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";

const cornerLeg = 24 / Math.SQRT2;
const morph = { duration: 0.28, ease: [0.215, 0.61, 0.355, 1] as const };

type LoadingProps = {
  path: MotionValue<string>;
  width: MotionValue<number>;
  height: MotionValue<number>;
  leg: MotionValue<number>;
  reduced: boolean;
};

function outline(width: number, height: number, leg: number) {
  return `M${leg} 0H${width - leg}L${width} ${leg}V${height - leg}L${width - leg} ${height}H${leg}L0 ${height - leg}V${leg}Z`;
}

function BreathingFrame({ path, reduced }: LoadingProps) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
      <m.path d={path} className="stroke-foreground" strokeWidth="1" initial={false}
        animate={{ opacity: reduced ? 0.6 : [0.15, 0.85, 0.15] }}
        transition={reduced ? morph : { duration: 1.8, ease: "easeInOut", repeat: Infinity }} />
    </svg>
  );
}

function PerimeterTrace({ path, reduced }: LoadingProps) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
      <m.path d={path} pathLength="1" className="stroke-foreground" strokeWidth="1" strokeLinecap="round"
        strokeDasharray="0.12 0.88" initial={false}
        animate={{ strokeDashoffset: reduced ? 0 : [0, -1] }}
        transition={reduced ? morph : { duration: 2.4, ease: "linear", repeat: Infinity }} />
    </svg>
  );
}

function ScanningLine({ leg, reduced }: LoadingProps) {
  const clipPath = useTransform(leg, (cut) => `polygon(${cut}px 0,calc(100% - ${cut}px) 0,100% ${cut}px,100% calc(100% - ${cut}px),calc(100% - ${cut}px) 100%,${cut}px 100%,0 calc(100% - ${cut}px),0 ${cut}px)`);
  return (
    <m.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
      <m.div className="absolute inset-0 border-b border-foreground/70 bg-gradient-to-t from-foreground/10 via-transparent to-transparent"
        initial={false} animate={{ transform: reduced ? "translateY(-50%)" : ["translateY(-100%)", "translateY(0%)"] }}
        transition={reduced ? morph : { duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }} />
    </m.div>
  );
}

function OrbitingDots({ path, reduced }: LoadingProps) {
  return (
    <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
      <m.path d={path} pathLength="1" className="stroke-foreground" strokeWidth="3" strokeLinecap="round"
        strokeDasharray="0 0.25" initial={false}
        animate={{ strokeDashoffset: reduced ? 0 : [0, -1] }}
        transition={reduced ? morph : { duration: 3.2, ease: "linear", repeat: Infinity }} />
    </svg>
  );
}

function FoldingCorner({ leg, position }: { leg: MotionValue<number>; position: string }) {
  return (
    <svg className={`absolute overflow-visible ${position}`} width={cornerLeg} height={cornerLeg} viewBox={`0 0 ${cornerLeg} ${cornerLeg}`}>
      <m.circle cx={0} cy={leg} r="1.5" className="fill-foreground" />
      <m.circle cx={leg} cy={0} r="1.5" className="fill-foreground" />
    </svg>
  );
}

function CollapsingCorners({ width, height, leg, reduced }: LoadingProps) {
  const progress = useMotionValue(0);
  const cut = useTransform(() => leg.get() + (cornerLeg - 2 * leg.get()) * progress.get());
  const path = useTransform(() => outline(width.get(), height.get(), cut.get()));

  useEffect(() => {
    if (reduced) return;
    const playback = animate(progress, [0, 1, 0], {
      duration: 2.4, ease: "easeInOut", repeat: Infinity,
    });
    return () => playback.stop();
  }, [progress, reduced]);

  return (
    <>
      <svg className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <m.path d={path} className="stroke-foreground/60" strokeWidth="1" />
      </svg>
      <FoldingCorner leg={cut} position="left-0 top-0" />
      <FoldingCorner leg={cut} position="right-0 top-0 rotate-90" />
      <FoldingCorner leg={cut} position="right-0 bottom-0 rotate-180" />
      <FoldingCorner leg={cut} position="left-0 bottom-0 rotate-270" />
    </>
  );
}

const loadingComponents = {
  breathe: BreathingFrame,
  trace: PerimeterTrace,
  scan: ScanningLine,
  orbit: OrbitingDots,
  fold: CollapsingCorners,
} as const;

export function BoxLoading({ state, corner }: { state: BoxLoadingState; corner: "diagonal" | "dot" }) {
  const svgRef = useRef<HTMLDivElement>(null);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const leg = useMotionValue(corner === "diagonal" ? cornerLeg : 0);
  const reduced = useReducedMotion() ?? false;
  const path = useTransform(() => outline(width.get(), height.get(), leg.get()));
  const Loading = loadingComponents[state];

  useEffect(() => {
    const target = svgRef.current;
    if (!target) return;
    // Update MotionValues directly while the box resizes; no React render per frame.
    const measure = () => {
      width.set(target.clientWidth);
      height.set(target.clientHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    return () => observer.disconnect();
  }, [width, height]);

  useEffect(() => {
    const playback = animate(leg, corner === "diagonal" ? cornerLeg : 0, reduced ? { duration: 0 } : morph);
    return () => playback.stop();
  }, [corner, leg, reduced]);

  return (
    <m.div ref={svgRef} className="pointer-events-none absolute inset-0" aria-hidden="true"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2 }}>
      <Loading path={path} width={width} height={height} leg={leg} reduced={reduced} />
    </m.div>
  );
}
