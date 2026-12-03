// A 45° corner with a 24px hypotenuse has two 24 / √2 legs.
const cornerLeg = 24 / Math.SQRT2;

const corners = [
  "top-0 left-0",
  "top-0 right-0 rotate-90",
  "bottom-0 right-0 rotate-180",
  "bottom-0 left-0 rotate-270",
];

export default function GlobalFrame() {
  return (
    <div className="pointer-events-none fixed inset-[20px] z-50 [--frame-corner:calc(24px/1.4142135623730951)] [--frame-join:calc(20px_+_var(--frame-corner))]" aria-hidden="true" data-global-frame>
      {/* An octagonal hole keeps the inside sharp and blurs only the outside. */}
      <div className="fixed inset-0 backdrop-blur-[4px] [clip-path:polygon(evenodd,0_0,100%_0,100%_100%,0_100%,0_0,var(--frame-join)_20px,calc(100%_-_var(--frame-join))_20px,calc(100%_-_20px)_var(--frame-join),calc(100%_-_20px)_calc(100%_-_var(--frame-join)),calc(100%_-_var(--frame-join))_calc(100%_-_20px),var(--frame-join)_calc(100%_-_20px),20px_calc(100%_-_var(--frame-join)),20px_var(--frame-join),var(--frame-join)_20px)]" />
      <div className="absolute inset-x-[var(--frame-corner)] top-0 border-t border-solid border-border" />
      <div className="absolute inset-y-[var(--frame-corner)] right-0 border-r border-solid border-border" />
      <div className="absolute inset-x-[var(--frame-corner)] bottom-0 border-b border-solid border-border" />
      <div className="absolute inset-y-[var(--frame-corner)] left-0 border-l border-solid border-border" />
      {corners.map((corner) => (
        <svg
          key={corner}
          className={`absolute overflow-visible ${corner}`}
          width={cornerLeg}
          height={cornerLeg}
          viewBox={`0 0 ${cornerLeg} ${cornerLeg}`}
          fill="none"
        >
          <path
            d={`M0 ${cornerLeg}L${cornerLeg} 0`}
            className="stroke-border"
            strokeWidth="1"
            strokeDasharray="1 3"
            strokeLinecap="round"
          />
          <circle cx="0" cy={cornerLeg} r="1.5" className="fill-foreground" />
          <circle cx={cornerLeg} cy="0" r="1.5" className="fill-foreground" />
        </svg>
      ))}
    </div>
  );
}
