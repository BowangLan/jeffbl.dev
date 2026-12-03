"use client";

import { usePathname } from "next/navigation";
import { useV1Store } from "@/app/(v1)/v1/v1-state";

// A 45° corner with a 24px hypotenuse has two 24 / √2 legs.
const cornerLeg = 24 / Math.SQRT2;

const entrance =
  "translate-x-0 translate-y-0 opacity-100 transition-[translate,clip-path,opacity] duration-600 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-data-[visible=false]/frame:opacity-0 motion-reduce:transition-none";

const dotEntrance =
  "translate-x-0 translate-y-0 transition-[translate] duration-600 ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:transition-none";

const corners = [
  "top-0 left-0 motion-safe:group-data-[visible=false]/frame:-translate-x-[var(--frame-start)] motion-safe:group-data-[visible=false]/frame:-translate-y-[var(--frame-start)]",
  "top-0 right-0 rotate-90 motion-safe:group-data-[visible=false]/frame:translate-x-[var(--frame-start)] motion-safe:group-data-[visible=false]/frame:-translate-y-[var(--frame-start)]",
  "bottom-0 right-0 rotate-180 motion-safe:group-data-[visible=false]/frame:translate-x-[var(--frame-start)] motion-safe:group-data-[visible=false]/frame:translate-y-[var(--frame-start)]",
  "bottom-0 left-0 rotate-270 motion-safe:group-data-[visible=false]/frame:-translate-x-[var(--frame-start)] motion-safe:group-data-[visible=false]/frame:translate-y-[var(--frame-start)]",
];

export default function GlobalFrame() {
  const pathname = usePathname();
  const initStep = useV1Store((state) => state.initStep);
  // Only the home route has a welcome sequence. Other routes show the frame immediately.
  const visible = pathname !== "/" || initStep === 2;

  return (
    <div className="group/frame pointer-events-none fixed inset-[20px] z-50 [--frame-corner:calc(24px/1.4142135623730951)] [--frame-join:calc(20px_+_var(--frame-corner))] [--frame-half-corner:calc(var(--frame-corner)/2)] [--frame-start:calc(20px_+_var(--frame-half-corner))]" aria-hidden="true" data-global-frame data-visible={visible}>
      {/* An octagonal hole keeps the inside sharp and blurs only the outside. */}
      <div className="fixed inset-0 opacity-100 transition-opacity duration-600 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-data-[visible=false]/frame:opacity-0 motion-reduce:transition-none backdrop-blur-[4px] [clip-path:polygon(evenodd,0_0,100%_0,100%_100%,0_100%,0_0,var(--frame-join)_20px,calc(100%_-_var(--frame-join))_20px,calc(100%_-_20px)_var(--frame-join),calc(100%_-_20px)_calc(100%_-_var(--frame-join)),calc(100%_-_var(--frame-join))_calc(100%_-_20px),var(--frame-join)_calc(100%_-_20px),20px_calc(100%_-_var(--frame-join)),20px_var(--frame-join),var(--frame-join)_20px)]" />
      {/* Clip full-length sides rather than scaling their strokes or changing layout. */}
      <div className={`fixed inset-x-0 top-[20px] border-t border-solid border-border [clip-path:inset(0_var(--frame-join))] motion-safe:group-data-[visible=false]/frame:[clip-path:inset(0_0)] motion-safe:group-data-[visible=false]/frame:-translate-y-[20px] ${entrance}`} />
      <div className={`fixed inset-y-0 right-[20px] border-r border-solid border-border [clip-path:inset(var(--frame-join)_0)] motion-safe:group-data-[visible=false]/frame:[clip-path:inset(0_0)] motion-safe:group-data-[visible=false]/frame:translate-x-[20px] ${entrance}`} />
      <div className={`fixed inset-x-0 bottom-[20px] border-b border-solid border-border [clip-path:inset(0_var(--frame-join))] motion-safe:group-data-[visible=false]/frame:[clip-path:inset(0_0)] motion-safe:group-data-[visible=false]/frame:translate-y-[20px] ${entrance}`} />
      <div className={`fixed inset-y-0 left-[20px] border-l border-solid border-border [clip-path:inset(var(--frame-join)_0)] motion-safe:group-data-[visible=false]/frame:[clip-path:inset(0_0)] motion-safe:group-data-[visible=false]/frame:-translate-x-[20px] ${entrance}`} />
      {corners.map((corner) => (
        <svg
          key={corner}
          className={`absolute overflow-visible ${entrance} ${corner}`}
          width={cornerLeg}
          height={cornerLeg}
          viewBox={`0 0 ${cornerLeg} ${cornerLeg}`}
          fill="none"
        >
          <path
            d={`M0 ${cornerLeg}L${cornerLeg} 0`}
            className="stroke-border [clip-path:inset(0_0)] transition-[clip-path] duration-600 ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-safe:group-data-[visible=false]/frame:[clip-path:inset(0_50%)] motion-reduce:transition-none"
            strokeWidth="1"
            strokeDasharray="1 3"
            strokeLinecap="round"
          />
          <circle
            cx="0"
            cy={cornerLeg}
            r="1.5"
            className={`fill-foreground motion-safe:group-data-[visible=false]/frame:translate-x-[var(--frame-half-corner)] motion-safe:group-data-[visible=false]/frame:-translate-y-[var(--frame-half-corner)] ${dotEntrance}`}
          />
          <circle
            cx={cornerLeg}
            cy="0"
            r="1.5"
            className={`fill-foreground motion-safe:group-data-[visible=false]/frame:-translate-x-[var(--frame-half-corner)] motion-safe:group-data-[visible=false]/frame:translate-y-[var(--frame-half-corner)] ${dotEntrance}`}
          />
        </svg>
      ))}
    </div>
  );
}
