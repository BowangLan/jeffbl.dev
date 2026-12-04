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
  "I'm a design engineer based in Palo Alto. I care about making complex workflows easier to navigate, from interfaces for exploring data to mobile and desktop apps.",
  <span key="background">
    I also build products across web, mobile, and desktop to solve my own problems
    and my domains of interest. I graduated from the{" "}
    <a
      href="https://www.washington.edu/"
      className="underline underline-offset-4 hover:text-neutral-100"
    >
      University of Washington
    </a>{" "}
    with a B.S. in Astronomy in August 2025. Away from a keyboard, I&apos;m usually on a
    badminton court.
  </span>,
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
