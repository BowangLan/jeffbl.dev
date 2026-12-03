export const HERO_HEIGHT_1 = 120;
export const HERO_HEIGHT_2 = 300;
export const HERO_WIDTH_1 = 48 * 16;
// The page column: every section aligns to this width, and the two fixed
// vertical hairlines sit at its edges.
export const HERO_WIDTH_2 = 56 * 16;

export const STEP_1_DURATION = 1100;

export const V1_EASE = [0.215, 0.61, 0.355, 1.0] as const;

export const V1_TRANSITION = {
  ease: V1_EASE,
  type: "tween" as const,
  duration: 0.5,
};

export const HERO_SUBTEXT = "Design engineer in Palo Alto.";

export const ABOUT_PARAGRAPHS = [
  "I'm a design engineer at GeoSpatios, building Air-OS, a geospatial aviation operations platform. I design and build interfaces for exploring aircraft movement, weather, and operational constraints over time.",
  "I also build products across web, mobile, and desktop, including Husky Search, Tourius Sports, and C3 Desktop. I graduated from the University of Washington with a B.S. in Astronomy in 2025. Away from a keyboard, I'm usually on a badminton court.",
];

export const ABOUT_TECH = [
  "TypeScript",
  "React",
  "Next.js",
  "TanStack Start",
  "Expo",
  "Electron",
  "Tailwind CSS",
  "Convex",
  "PostgreSQL",
  "Python",
  "FastAPI",
];
