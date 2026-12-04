export const boxLoadingVariants = {
  breathe: { label: "Breathing frame", description: "The outline gently fades in and out." },
  trace: { label: "Perimeter trace", description: "A short stroke travels around the frame." },
  scan: { label: "Scanning line", description: "A fine line sweeps through the interior." },
  orbit: { label: "Orbiting dots", description: "Four dots circulate along the outline." },
  fold: { label: "Collapsing corners", description: "Diagonal corners fold into dots and reopen." },
} as const;

export type BoxLoadingState = keyof typeof boxLoadingVariants;
