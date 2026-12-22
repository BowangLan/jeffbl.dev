export const TECH_TAGS: Record<string, Tag> = {
  // programming languages
  javascript: {
    slug: "javascript",
    name: "JavaScript",
    categories: [],
  },
  typescript: {
    slug: "typescript",
    name: "TypeScript",
    categories: [],
  },
  python: {
    slug: "python",
    name: "Python",
    categories: [],
  },
  java: {
    slug: "java",
    name: "Java",
    categories: [],
  },
  swift: {
    slug: "swift",
    name: "Swift",
    categories: [],
  },
  rust: {
    slug: "rust",
    name: "Rust",
    categories: [],
  },
  webassembly: {
    slug: "webassembly",
    name: "WebAssembly",
    categories: [],
  },

  // styling
  tailwindcss: {
    slug: "tailwindcss",
    name: "Tailwind CSS",
    categories: [],
  },
  shadcn: {
    slug: "shadcn",
    name: "Shadcn",
    categories: [],
  },
  motion: {
    slug: "motion",
    name: "Motion (Framer Motion)",
    categories: [],
  },

  // frameworks
  webgl: {
    slug: "webgl",
    name: "WebGL 2",
    categories: [],
  },
  gpui: {
    slug: "gpui",
    name: "GPUI",
    categories: [],
  },
  react: {
    slug: "react",
    name: "React",
    categories: [],
  },
  nextjs: {
    slug: "nextjs",
    name: "Next.js",
    categories: [],
  },
  tanstackstart: {
    slug: "tanstackstart",
    name: "TanStack Start",
    categories: [],
  },
  electron: {
    slug: "electron",
    name: "Electron",
    categories: [],
  },
  reactnative: {
    slug: "reactnative",
    name: "React Native",
    categories: [],
  },
  one: {
    slug: "one",
    name: "One",
    categories: [],
  },
  expo: {
    slug: "expo",
    name: "Expo",
    categories: [],
  },
  chromeextension: {
    slug: "chromeextension",
    name: "Chrome Extension",
    categories: [],
  },
  fastapi: {
    slug: "fastapi",
    name: "FastAPI",
    categories: [],
  },

  // databases
  convex: {
    slug: "convex",
    name: "Convex",
    categories: [],
  },
  postgresql: {
    slug: "postgresql",
    name: "PostgreSQL",
    categories: [],
  },
  redis: {
    slug: "redis",
    name: "Redis",
    categories: [],
  },

  // deployment
  vercel: {
    slug: "vercel",
    name: "Vercel",
    categories: [],
  },
  railway: {
    slug: "railway",
    name: "Railway",
    categories: [],
  },

  // dev tools
  bun: {
    slug: "bun",
    name: "Bun",
    categories: [],
  },
  git: {
    slug: "git",
    name: "Git",
    categories: [],
  },
  github: {
    slug: "github",
    name: "GitHub",
    categories: [],
  },
  docker: {
    slug: "docker",
    name: "Docker",
    categories: [],
  },
  mcp: {
    slug: "mcp",
    name: "MCP",
    categories: [],
  },
} as const;

// longDescription uses \n\n to separate paragraphs; detail pages split on it.
export const ALL_PROJECTS: Project[] = [
  {
    title: "Telltale",
    slug: "telltale",
    shortDescription:
      "A native macOS dashboard that turns shell output into floating charts, gauges, and tables",
    longDescription:
      "Telltale lets you keep an eye on a command while you work. A panel can show memory usage as a gauge, plot network traffic over time, or list the processes using the most RAM. Panels float across macOS Spaces without taking keyboard focus.\n\nBuilt with Rust and GPUI, Telltale can run a command once, poll it on a schedule, or stream each new line as a reading. Edits to a single TOML file update the dashboard live. If an edit fails, the last working dashboard stays on screen.",
    githubUrl: "https://github.com/BowangLan/telltale",
    dateRange: {
      start: "2026-12-20",
      ongoing: true,
    },
    tags: [TECH_TAGS.rust, TECH_TAGS.gpui],
    content: [],
  },
  {
    title: "Rastropy",
    slug: "rastropy",
    shortDescription:
      "Rust implementations of selected Astropy operations for faster astronomy workflows in Python",
    longDescription:
      "Rastropy lets astronomers speed up existing Python code by changing an import or wrapping a section in a context manager. Supported calls run in Rust, and Astropy handles inputs outside that coverage.\n\nI tested the implementations against Astropy and benchmarked them on real astronomy workflows. In one Kepler flare search, both versions found the same 5,974 candidates. Rastropy took 138 milliseconds compared with 30.46 seconds for Astropy.",
    githubUrl: "https://github.com/BowangLan/rastropy",
    dateRange: {
      start: "2026-12-14",
      ongoing: true,
    },
    tags: [TECH_TAGS.rust, TECH_TAGS.python],
    content: [],
  },
  {
    title: "Audisand",
    slug: "audisand",
    shortDescription:
      "Ten interactive sand sculptures that scatter in the wind and take shape again",
    longDescription:
      "In Audisand, you can circle a whale made of sand or watch the wind carry away a fleet of crimson ships. Pause mid-gust and orbit the suspended grains to see the shape from another angle.\n\nWebGL 2 shaders light the individual grains and animate their movement. The browser generates the geometry, particles, and ambient sound locally, so the entire gallery runs offline from a single HTML file.",
    githubUrl: "https://github.com/BowangLan/audisand",
    dateRange: {
      start: "2026-12-12",
      ongoing: true,
    },
    tags: [TECH_TAGS.javascript, TECH_TAGS.webgl],
    content: [],
  },
  {
    title: "Astro LC",
    slug: "astro-lc",
    shortDescription:
      "Interactive workspace for exploring astronomical light curves and searching for periodic signals",
    longDescription:
      "Astro LC brings Kepler, K2, and TESS observations into an interactive workspace for exploring light curves and target-pixel data. Search MAST or open local FITS files, inspect pixel frames, define apertures, and compare extracted flux layers.\n\nScientific processing runs locally in browser Web Workers, with TypeScript algorithms and shared Rust kernels exposed through WebAssembly. A FastAPI service handles archive searches and downloads, while filtering, detrending, and BLS and Lomb–Scargle period searches run in the browser.\n\nBuilt numerical parity and benchmark harnesses against Lightkurve reference workflows, with documented compatibility boundaries for each operation and dataset.",
    githubUrl: "https://github.com/BowangLan/astro-lc",
    dateRange: {
      start: "2026-12-01",
      ongoing: true,
    },
    tags: [
      TECH_TAGS.react,
      TECH_TAGS.rust,
      TECH_TAGS.webassembly,
      TECH_TAGS.fastapi,
    ],
    content: [],
  },
  {
    title: "Amenus UI",
    slug: "amenus-ui",
    shortDescription:
      "A React component library and live workbench for designing and testing themes across a full interface",
    longDescription:
      "Amenus UI pairs a Base UI component library with a shadcn registry. In Studio, you can browse complete interface examples, copy their TSX, and inspect the components behind each one.\n\nThe playground lets you change a design token and see its effect across individual controls and full layouts in light and dark mode. The Impact view traces a token through styling rules to the components that use it. You can export the changes as CSS.",
    githubUrl: "https://github.com/BowangLan/amenus-ui",
    dateRange: {
      start: "2026-11-27",
      ongoing: true,
    },
    tags: [TECH_TAGS.react, TECH_TAGS.typescript, TECH_TAGS.shadcn],
    content: [],
  },
  {
    title: "Google Health Sync",
    slug: "google-health",
    shortDescription:
      "Personal health dashboard for nutrition, calorie budgets, and weight trends, synced with Google Health",
    longDescription:
      "Google Health Sync brings nutrition and weight tracking into one personal dashboard. Log meals and weigh-ins, compare calorie intake with calories burned, and follow protein goals and macro breakdowns alongside a daily food journal.\n\nLinked weight, calorie, and protein charts show trends across 30 days to a year. Seven-day weight averages and weekly change help track longer-term progress, while selecting a date in a chart opens that day's journal.\n\nBuilt with React, TypeScript, and a local Python service backed by the hsync CLI. Food and weight records are stored as editable Markdown files and synced with Google Health. New entries can sync immediately; local edits and deletions wait for an explicit push, with conflict detection and recovery journals for interrupted operations.",
    githubUrl: "https://github.com/BowangLan/google-health",
    dateRange: {
      start: "2026-09-26",
      ongoing: true,
    },
    tags: [TECH_TAGS.python, TECH_TAGS.react, TECH_TAGS.typescript],
    content: [],
  },
  {
    title: "Starbucks CLI",
    slug: "starbucks-cli",
    shortDescription:
      "Unofficial TypeScript SDK and CLI for Starbucks menus, stores, accounts, and carts",
    longDescription:
      "Starbucks CLI exposes store search, menus, product customization, account information, and local cart management through an unofficial TypeScript SDK and command-line interface.\n\nThe client uses standard fetch requests with a persistent cookie jar. Sign-in runs the website's protection scripts in jsdom, and subsequent commands reuse the verified session without launching a browser.\n\nLocal carts support item customization and price quotes, with documented endpoint mappings and verification limits. Order submission is disabled by default and requires explicit opt-in; live submission remains unverified.",
    githubUrl: "https://github.com/BowangLan/starbucks-cli",
    dateRange: {
      start: "2026-09-25",
      ongoing: true,
    },
    tags: [TECH_TAGS.typescript, TECH_TAGS.bun],
    content: [],
  },
  {
    title: "Daily Activity",
    slug: "daily-act-one",
    shortDescription:
      "Git and GitHub activity dashboard with an interactive daily dial and monthly calendar",
    longDescription:
      "Daily Activity visualizes Git commits and merged GitHub pull requests in an interactive 24-hour dial and monthly calendar. Selecting an hour reveals its activity, with counts grouped in the viewer's local time zone.\n\nBuilt with One and React Native, sharing the screen, SVG dial, and Reanimated interactions across web and native JavaScript bundles. Web is the current preview target; native device behavior has not yet been verified.\n\nA server-side collector reads local Git repositories and authenticated GitHub CLI results, deduplicates activity across identities, and persists monthly snapshots in SQLite. Shared Zustand state keeps daily and monthly views consistent and preserves displayed activity when a refresh fails.",
    dateRange: {
      start: "2026-11-14",
      ongoing: true,
    },
    tags: [TECH_TAGS.one, TECH_TAGS.reactnative, TECH_TAGS.typescript],
    content: [],
  },
  {
    title: "Husky Search",
    slug: "husky-search",
    thumbnail: {
      src: "/project-thumbnails/husky-search-web-4x3.png",
      alt: "Husky Search course details with grade distribution and prerequisites",
    },
    shortDescription:
      "Course search & planning platform for students at the University of Washington",
    longDescription:
      "Husky Search brings course search, prerequisites, schedules, and evaluations across all three UW campuses into one planning interface. An interactive prerequisite graph and schedule builder help students explore courses and assemble a plan.\n\nBuilt a PostgreSQL pipeline that unifies catalog, schedule, prerequisite, and evaluation data, including courses without current offerings. The live enrollment pipeline uses Convex, PostgreSQL, and Redis, targeting five-second refreshes for courses in view and skipping Convex reads and writes for unchanged snapshots.\n\nReduced prerendered homepage HTML by 92% in a production build by trimming course-card payloads, loading course details on demand, and replacing an embedded base64 image.",
    websiteUrl: "https://huskysearch.fyi",
    githubUrl: "https://github.com/BowangLan/husky-search",
    dateRange: {
      start: "2025-08-01",
      ongoing: true,
    },
    tags: [
      TECH_TAGS.nextjs,
      TECH_TAGS.convex,
      TECH_TAGS.postgresql,
      TECH_TAGS.redis,
      TECH_TAGS.python,
    ],
    content: [],
  },
  {
    title: "C3 Desktop",
    slug: "c3-desktop",
    shortDescription:
      "Local-first desktop app that replaces instructor Canvas LMS workflows with automated tooling",
    longDescription:
      "C3 is a local-first desktop application that replaces fragile Canvas LMS web workflows with reliable, automated tooling that instructors control entirely on their own machines.\n\nTranslated insights from 10+ faculty interviews into concrete interaction designs, iterating on prototypes to support complex teaching workflows with transparency and reversibility.\n\nPrivacy, offline reliability, and trust shaped both the architecture and the UX: an Electron app with a typed Canvas domain layer (courses, assignments, announcements, planner, files) backed by a FastAPI service.",
    websiteUrl: "https://c3teach.com",
    dateRange: {
      start: "2025-11-01",
      ongoing: true,
    },
    tags: [TECH_TAGS.electron, TECH_TAGS.fastapi, TECH_TAGS.shadcn],
    content: [],
  },
  {
    title: "Anime Tracker",
    slug: "anime-tracker",
    thumbnail: {
      src: "/project-thumbnails/anime-tracker-4x3.png",
      alt: "Anime Tracker dashboard with today's releases, episode progress, and popular seasonal shows",
    },
    shortDescription:
      "Seasonal anime dashboard for following shows, tracking episodes, and planning what to watch next",
    longDescription:
      "Anime Tracker brings the current anime season into one dashboard: today's releases, next-episode countdowns, catch-up progress, and a ranked list of popular shows. Following a show keeps its season progress close at hand.\n\nDedicated Schedule, Discover, Search, and Favorites views support different ways to find the next watch. Episode progress and favorites stay on the device, with no account required.\n\nBuilt with Next.js 16 and React 19, using AniList's GraphQL API for the seasonal catalog and airing data. Release times adapt to the viewer's local timezone.",
    screenshots: [
      {
        src: "/project-screenshots/anime-tracker/home-desktop.png",
        alt: "Anime Tracker desktop dashboard showing today's releases and popular shows",
        caption: "The season at a glance, with today's episodes, catch-up progress, and popular shows.",
        width: 1440,
        height: 1080,
      },
      {
        src: "/project-screenshots/anime-tracker/schedule-desktop.png",
        alt: "Anime Tracker weekly release schedule",
        caption: "A dedicated schedule for planning the week's viewing.",
        width: 1440,
        height: 1080,
      },
      {
        src: "/project-screenshots/anime-tracker/discover-desktop.png",
        alt: "Anime Tracker Discover view for browsing anime",
        caption: "Discover shows beyond the daily release list.",
        width: 1440,
        height: 1080,
      },
    ],
    websiteUrl: "https://anime-tracker-phi-two.vercel.app",
    githubUrl: "https://github.com/BowangLan/anime-tracker",
    dateRange: {
      start: "2026-07-13",
      ongoing: true,
    },
    tags: [TECH_TAGS.nextjs, TECH_TAGS.react, TECH_TAGS.shadcn],
    content: [],
  },
  {
    title: "Napsis",
    slug: "napsis",
    shortDescription:
      "Personal note-taking app with AI-powered search & knowledge graph",
    longDescription:
      "Napsis is a personal note-taking app built around the idea that notes become more useful when they're connected: AI-powered search plus a knowledge graph that links related notes automatically.\n\nDesigned the capture-first writing experience to stay out of the way, while graph building and retrieval run in the background.\n\nBuilt on TanStack Start with Convex and PostgreSQL, structured so the graph and search layers can evolve without redesigning core note flows.",
    websiteUrl: "https://napsis.app",
    dateRange: {
      start: "2025-11-01",
      ongoing: true,
    },
    tags: [TECH_TAGS.tanstackstart, TECH_TAGS.convex, TECH_TAGS.postgresql],
    content: [],
  },
  {
    title: "YouTube Muse",
    slug: "youtube-muse",
    thumbnail: {
      src: "/project-thumbnails/youtube-muse-4x3.png",
      alt: "YouTube Muse playlist dashboard with its music player",
    },
    shortDescription: "Lightweight music player built on top of YouTube",
    longDescription:
      "YouTube Muse turns YouTube into a focused, lightweight music player: no feed, no autoplay rabbit holes, just your music.\n\nStructured as a Bun + Turborepo monorepo shipping two targets from one codebase: a Next.js web app and an Electron desktop shell.\n\nIntegrates both official and unofficial YouTube APIs for search, playback, and library management.",
    websiteUrl: "https://youtube-muse.vercel.app",
    githubUrl: "https://github.com/BowangLan/youtube-muse",
    dateRange: {
      start: "2025-11-27",
      ongoing: true,
    },
    tags: [TECH_TAGS.nextjs, TECH_TAGS.electron, TECH_TAGS.motion],
    content: [],
  },
  {
    title: "GHub",
    slug: "ghub",
    shortDescription:
      "Native macOS app for monitoring local repositories, pull requests, and CI",
    longDescription:
      "GHub is a native macOS menu-bar app that keeps the state of local Git repositories visible at a glance: current branches, working-tree changes, ahead/behind status, open pull requests, and CI results.\n\nIt combines local Git data with GitHub CLI results, stores snapshots in SQLite, and refreshes multiple watched repositories without managing a separate set of GitHub credentials.\n\nBuilt in SwiftUI with focused views for repository status, branch and PR references, diff details, and quick actions including squash merges.",
    githubUrl: "https://github.com/BowangLan/ghub",
    dateRange: {
      start: "2026-05-05",
      ongoing: true,
    },
    tags: [TECH_TAGS.swift, TECH_TAGS.git, TECH_TAGS.github],
    content: [],
  },
  {
    title: "KG Chat",
    slug: "kg-chat",
    shortDescription: "Personal knowledge base with AI chat & MCP support",
    longDescription:
      "KG Chat is a personal knowledge base where an AI chat interface can explore and modify structured knowledge: notes, tables, and the relationships between them.\n\nArchitected a custom MCP server exposing 15+ scoped tools, so AI agents can safely read and write user data with explicit permissions and debuggable behavior.\n\nEnd-to-end auth and access control with Clerk and Convex keep multi-user workflows predictable across the UI, APIs, and agent actions.",
    websiteUrl: "https://kgchat.app",
    dateRange: {
      start: "2025-11-01",
      ongoing: true,
    },
    tags: [TECH_TAGS.nextjs, TECH_TAGS.convex, TECH_TAGS.mcp],
    content: [],
  },
  {
    title: "Resume Editor",
    slug: "resume-editor",
    shortDescription:
      "LaTeX-based resume editor web app with AI-powered PDF import",
    longDescription:
      "A LaTeX resume editor that removes the LaTeX: upload an existing PDF resume and AI parsing (Vercel AI SDK) converts it into structured, editable form fields.\n\nA split-view editor shows the form on one side and live syntax-highlighted LaTeX output on the other, with one-click export to .tex.\n\nBuilt with Next.js 16, React 19, Tailwind v4, shadcn/ui, and Zustand.",
    websiteUrl: "https://resume-editor-iota.vercel.app",
    githubUrl: "https://github.com/BowangLan/resume-editor",
    dateRange: {
      start: "2025-12-05",
      ongoing: true,
    },
    tags: [TECH_TAGS.nextjs, TECH_TAGS.shadcn],
    content: [],
  },
  {
    title: "Tourius Sports",
    slug: "tourius",
    websiteUrl: "https://touriusports.pro/",
    thumbnail: {
      src: "/project-thumbnails/tourius-sports-4x3.png",
      alt: "Tourius Sports tournament view with badminton match results",
    },
    shortDescription:
      "Web and mobile app for following badminton tournaments, draws, players, and match results",
    longDescription:
      "Tourius Sports brings badminton tournaments, draws, players, and match results into a web and mobile experience backed by TournamentSoftware data.\n\nRedesigned the Expo app with a reusable React Native design system, match cards, and light and dark themes. Rebuilt tournament and draw screens with round timelines and entry search.\n\nBuilt persistent sync jobs that update match results per draw and refresh bracket structure on separate schedules, with configurable intervals, automatic retries, and an admin view for job status.",
    dateRange: {
      start: "2025-03-01",
      ongoing: true,
    },
    tags: [TECH_TAGS.expo, TECH_TAGS.reactnative, TECH_TAGS.convex],
    content: [],
  },
  {
    title: "Flytie",
    slug: "flytie",
    shortDescription:
      "Live global flight tracker with a GPU-rendered map and historical replay",
    longDescription:
      "Flytie renders live global air traffic from ADS-B Exchange on a GPU-accelerated map (deck.gl + MapLibre), enriched with flight metadata from AeroDataBox.\n\nSupports historical replay with timeline scrubbing, weather radar overlays, and ARTCC airspace boundaries.\n\nBuilt with TanStack Start, React 19, Convex, and Redis caching, running on Bun.",
    websiteUrl: "https://flytie.vercel.app",
    githubUrl: "https://github.com/BowangLan/flytie",
    dateRange: {
      start: "2026-02-27",
      end: "2026-03-01",
    },
    tags: [TECH_TAGS.tanstackstart, TECH_TAGS.convex, TECH_TAGS.redis],
    content: [],
  },
  {
    title: "ChatGPT Archive",
    slug: "chatgpt-archive",
    shortDescription:
      "Chrome extension for organizing and searching your ChatGPT conversations",
    longDescription:
      "A Chrome extension (Manifest V3) that adds the organization layer ChatGPT never had: folders, pinning, full-text search with a command palette, and bulk actions across conversations.\n\nOne of my longest-lived side projects, maintained since 2023 across multiple ChatGPT UI overhauls.",
    githubUrl: "https://github.com/BowangLan/chatgpt-archive",
    dateRange: {
      start: "2023-06-23",
      ongoing: true,
    },
    tags: [TECH_TAGS.chromeextension, TECH_TAGS.react, TECH_TAGS.typescript],
    content: [],
  },
  {
    title: "HTMS",
    slug: "htms",
    shortDescription:
      "Python web-scraping library where scrapers are written as HTML",
    longDescription:
      "HTMS is a small Python library built on an unusual idea: declare web-scraping tasks in HTML-like markup instead of imperative code. Requests, pagination, XPath extraction, follow-up requests, and JSON output are all expressed as tags, then executed with a single command.\n\nA design exercise in building a declarative DSL, published as a pip-installable package.",
    githubUrl: "https://github.com/BowangLan/htms",
    dateRange: {
      start: "2024-08-27",
      end: "2024-09-01",
    },
    tags: [TECH_TAGS.python],
    content: [],
  },
  {
    title: "EmojiCloud",
    slug: "emoji-cloud",
    shortDescription:
      "Open-source emoji word-cloud visualization library for Python",
    longDescription:
      "EmojiCloud generates word clouds out of emoji: rectangle, ellipse, and image-masked canvases, support for seven emoji vendors, and customizable color handling.\n\nBuilt in 2022 as my first polished open-source Python library, with a full README, examples, and published package.",
    githubUrl: "https://github.com/BowangLan/emoji-cloud-engine",
    dateRange: {
      start: "2022-07-27",
      end: "2022-12-01",
    },
    tags: [TECH_TAGS.python],
    content: [],
  },
  {
    title: "Better Grades",
    slug: "better-grades",
    shortDescription:
      "Chrome extension that reskins and enhances Canvas LMS for students",
    longDescription:
      "Better Grades rebuilds the Canvas LMS experience inside a Chrome extension: course dashboards, assignment sheets with score rings and statistics, a weekly calendar, file trees, announcements, and dark mode.\n\nAn earlier chapter of a six-year arc of building tools for UW students that later led to C3 and Husky Search.",
    dateRange: {
      start: "2024-01-01",
      end: "2024-05-01",
    },
    tags: [TECH_TAGS.chromeextension, TECH_TAGS.react, TECH_TAGS.typescript],
    content: [],
  },
];

// Controls which projects are featured and the order they appear in.
export const FEATURE_PROJECT_SLUGS: string[] = [
  "husky-search",
  "tourius",
  "astro-lc",
  "daily-act-one",
  "telltale",
  "amenus-ui",
];

export const FEATURE_PROJECTS: Project[] = FEATURE_PROJECT_SLUGS.map((slug) => {
  const project = ALL_PROJECTS.find((project) => project.slug === slug);
  if (!project) {
    throw new Error(`Featured project not found: ${slug}`);
  }
  return project;
});

export const HOME_PAGE_EXPERIENCES: Experience[] = [
  {
    title: "Design Engineer",
    slug: "design-engineer-geospatios",
    organization: "GeoSpatios",
    location: "Palo Alto, CA",
    shortDescription:
      "Designing and building Air-OS interfaces for exploring aircraft movement, weather, and operational constraints over time.",
    longDescription:
      "Design and implement features for Air-OS, a geospatial aviation operations platform that models aircraft movement, weather, and operational constraints over time. Apply spatial and time-series analysis, coordinate systems, and data visualization to build interfaces for exploring aviation data.",
    content: "",
    dateRange: {
      start: "2026-03-24",
      ongoing: true,
    },
  },
  {
    title: "Lead Software Engineer (Part-Time)",
    slug: "lead-swe-performance-formula",
    organization: "Performance Formula",
    location: "Seattle, WA",
    shortDescription:
      "Built a React Native and Expo app for iOS and Android, plus a Next.js admin dashboard with LLM-assisted workflows that saves staff 10+ hours of manual work per week.",
    longDescription:
      "Built a cross-platform iOS and Android app with React Native and Expo, using Convex for the backend and WorkOS for authentication. Built a Next.js admin dashboard with LLM-assisted data workflows, saving staff 10+ hours of manual work per week.",
    content: "",
    dateRange: {
      start: "2025-04-01",
      end: "2026-03-24",
    },
  },
  {
    title: "Lead Software Engineer (Part-Time)",
    slug: "lead-swe-violet",
    organization: "Violet",
    location: "Seattle, WA",
    shortDescription:
      "Shipped a production mobile app using React Native and Expo, owning UX decisions, component architecture, and end-to-end frontend implementation.",
    longDescription:
      "Shipped a production mobile application using React Native and Expo, owning UX decisions, component architecture, and end-to-end frontend implementation. Collaborated with product stakeholders to translate evolving requirements into interactive features, balancing usability, performance, and maintainability. Designed frontend systems that supported future iteration without redesigning core flows.",
    content: "",
    dateRange: {
      start: "2024-09-01",
      end: "2025-08-01",
    },
  },
  {
    title: "Team Leader & Software Engineer",
    slug: "team-leader-hua-classmates",
    organization: "Organization of Hua Classmates",
    location: "Seattle, WA",
    shortDescription:
      "Led the redesign and rebuild of a high-traffic web platform using Next.js, TailwindCSS, and shadcn-ui, supporting 400k+ monthly requests. Coordinated a ~10-person team across design critiques, technical reviews, and milestone planning.",
    longDescription:
      "Led the redesign and rebuild of a high-traffic web platform using Next.js, TailwindCSS, and shadcn-ui, improving usability and visual consistency across the product. Supported 400k+ monthly requests, ensuring UI performance and reliability under load. Coordinated a ~10-person team, facilitating design critiques, technical reviews, and milestone planning.",
    content: "",
    dateRange: {
      start: "2022-09-01",
      end: "2026-03-24",
    },
  },
];
