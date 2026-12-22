export const profile = {
  name: "Kenny G. Sunday",
  short: "Kenny Sunday",
  role: "Front-End Engineer",
  email: "kennysnd18@gmail.com",
  github: "https://github.com/Godwin4kossi",
  location: "Lagos, Nigeria",
  cv: "/Kenny_Sunday_CV.pdf",
};

export const stack = [
  "React",
  "TypeScript",
  "TanStack Query",
  "React Router v6",
  "Tailwind CSS",
  "shadcn/ui",
  "GSAP",
  "WordPress",
  "Supabase",
  "Node.js (learning)",
  "Vite",
  "Axios",
];

export type Visual = "healthcube" | "voltgrid" | "api" | "knots" | "taskearner" | "attendance";

export type Project = {
  title: string;
  blurb: string;
  role: string;
  tags: string[];
  /** Fallback illustration when there is no real screenshot. */
  visual: Visual;
  /** Real screenshot (from /public/previews). */
  image?: string;
  /** Live site. Shows the "Visit live site" button. */
  href?: string;
  /** id of the matching item in `gallery`, to link to the preview page. */
  galleryId?: string;
};

export const projects: Project[] = [
  {
    title: "HealthCube",
    blurb:
      "Multi-tenant hospital management SaaS with separate admin and patient apps, isolating each hospital by tenant code across two live domains.",
    role: "Front-End Engineer",
    tags: ["React", "TypeScript", "TanStack Query", "React Router v6"],
    visual: "healthcube",
    image: "/previews/healthcube-dashboard.webp",
    href: "https://healthcube.revocube.net/",
    galleryId: "healthcube",
  },
  {
    title: "Revocube Spaces",
    blurb:
      "Estate management dashboard with role-based users, notice board, maintenance requests, visitor verification, expenses and subscription payments.",
    role: "Front-End Engineer",
    tags: ["React", "Vite", "TanStack Query", "Roles & permissions"],
    visual: "voltgrid",
    image: "/previews/revocube-spaces-users.webp",
    href: "https://estates.revocube.net/",
    galleryId: "spaces",
  },
  {
    title: "Revlinks Assets",
    blurb:
      "Company asset tracking with a searchable, filterable asset table, bulk upload, status badges, assigned assets, request log and repairs.",
    role: "Front-End Engineer",
    tags: ["React", "Data tables", "Bulk upload"],
    visual: "attendance",
    image: "/previews/revlinks-assets.webp",
    href: "https://assets.revocube.net/asset-page",
    galleryId: "assets",
  },
  {
    title: "InboxNaira",
    blurb:
      "Task-reward platform where users complete verified social and survey tasks and withdraw to Nigerian banks and wallets. I build the interface in React on a Supabase backend.",
    role: "Front-End + Supabase",
    tags: ["React", "Supabase", "Payouts UI"],
    visual: "taskearner",
    href: "https://www.inboxnaira.com/",
  },
  {
    title: "Tradasy",
    blurb:
      "No-code platform that lets Nigerian businesses open an online store in minutes, with card and bank-transfer payments. Built together with the team.",
    role: "Collaboration",
    tags: ["E-commerce", "Teamwork"],
    visual: "knots",
    href: "https://tradasy.com/",
  },
  {
    title: "HisBalm",
    blurb:
      "Christian devotional blog on a custom-built WordPress theme: a latest-posts slider, post cards, load more, search and RSS.",
    role: "Custom WordPress theme",
    tags: ["WordPress", "Custom theme", "Responsive"],
    visual: "knots",
    image: "/previews/hisbalm-home.webp",
    href: "https://hisbalm.com.ng/",
    galleryId: "hisbalm",
  },
  {
    title: "Seven Knots Apartments",
    blurb:
      "Booking site with a scroll-driven hero and custom modal carousel, using native-scroll and CSS view-timeline fallbacks for mobile and iOS Safari.",
    role: "Front-End Engineer",
    tags: ["GSAP", "ScrollTrigger", "Lenis"],
    visual: "knots",
    href: "https://7knotsapartments.com/",
  },
  {
    title: "VoltGrid",
    blurb:
      "Merchant dashboard for navigation and transaction management, with guided onboarding tours that walk first-time merchants through the product.",
    role: "Front-End Engineer",
    tags: ["React", "JSX", "react-joyride"],
    visual: "voltgrid",
  },
  {
    title: "createApiClient",
    blurb:
      "A project-agnostic Axios client factory extracted from HealthCube, with JWT expiry detection and FormData-aware requests for multipart uploads.",
    role: "Shared Platform",
    tags: ["Axios", "JWT", "TypeScript"],
    visual: "api",
  },
  {
    title: "Biometric Attendance",
    blurb:
      "Front-end interface for a staff attendance and reporting tool, built for clear daily records and fast review.",
    role: "Front-End Engineer",
    tags: ["React", "Reporting UI"],
    visual: "attendance",
  },
];

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  category: "dashboard" | "website";
  tag: string;
  src: string;
  href?: string;
};

/**
 * Preview gallery. To add more, drop a .webp/.png into /public/previews and add an item here.
 */
export const gallery: GalleryItem[] = [
  {
    id: "healthcube",
    title: "HealthCube · Admin dashboard",
    caption:
      "Income overview cards, yearly and monthly income charts and a weekly appointments calendar.",
    category: "dashboard",
    tag: "Dashboard",
    src: "/previews/healthcube-dashboard.webp",
    href: "https://healthcube.revocube.net/",
  },
  {
    id: "spaces",
    title: "Revocube Spaces · Users",
    caption:
      "Role-based user list with search, column visibility, export options and row actions.",
    category: "dashboard",
    tag: "Admin panel",
    src: "/previews/revocube-spaces-users.webp",
    href: "https://estates.revocube.net/",
  },
  {
    id: "assets",
    title: "Revlinks · Asset page",
    caption:
      "Asset table with search, filters, bulk upload, status badges and pagination.",
    category: "dashboard",
    tag: "Admin panel",
    src: "/previews/revlinks-assets.webp",
    href: "https://assets.revocube.net/asset-page",
  },
  {
    id: "hisbalm",
    title: "HisBalm · Custom WordPress theme",
    caption:
      "Latest-posts slider, post cards, load more and a subscribe call to action.",
    category: "website",
    tag: "WordPress theme",
    src: "/previews/hisbalm-home.webp",
    href: "https://hisbalm.com.ng/",
  },
  {
    id: "SevenKnots",
    title: "Hotel booking site · Seven Knots Apartments",
    caption:
      "Scroll-driven hero and custom modal carousel, with native-scroll and CSS view-timeline fallbacks for mobile and iOS Safari.",
    category: "website",
    tag: "React Tailwind",
    src: "/previews/screenshot-seven-knots.png",
    href: "https://7knotsapartments.com/",
  },
];

export const reasons = [
  {
    title: "Auth you can trust",
    body: "httpOnly-cookie sessions, Axios interceptors and JWT pre-refresh so users stop getting logged out mid-task.",
    art: "lock",
    tall: true,
  },
  {
    title: "Performance-first craft",
    body: "Scroll-driven motion with GSAP and Lenis, lazy-loaded views and native fallbacks that hold up on iOS Safari.",
    art: "wave",
    tall: false,
  },
  {
    title: "Multi-tenant architecture",
    body: "Reusable ProtectedRoute, TenantEntry and Entry components that keep every tenant isolated and routing predictable.",
    art: "grid",
    tall: false,
  },
  {
    title: "Front-end first, backend curious",
    body: "I wire Supabase into real products, and I'm growing into Node.js so I can shape the APIs my interfaces depend on.",
    art: "globe",
    tall: true,
  },
];

export const experience = [
  {
    when: "2023 – Present",
    org: "Revocube Technologies",
    title: "Front-End Engineer",
    points: [
      "Build and maintain production React apps across healthcare, estate management, asset tracking and e-commerce products.",
      "Re-architected HealthCube's multi-tenant routing and rebuilt its authentication to remove silent logouts.",
      "Extracted shared Axios utilities into a reusable createApiClient used across Revocube's front-end projects.",
    ],
  },
  {
    when: "Independent",
    org: "InboxNaira",
    title: "Front-End Engineer · Supabase backend",
    points: [
      "Build the interface of a task-reward platform in React, backed by Supabase.",
      "Learning backend fundamentals along the way, starting with Supabase and now Node.js.",
    ],
  },
  {
    when: "Earlier",
    org: "WordPress & Design",
    title: "Web Developer",
    points: [
      "Built a custom WordPress theme for HisBalm, plus earlier sites with Elementor and WP Bakery, which sharpened my eye for UI detail.",
    ],
  },
];

export const principles = [
  {
    title: "Own the whole feature",
    body: "From routing and state to API contracts and deployment config, I stay with a feature until it ships.",
  },
  {
    title: "Make failure states boring",
    body: "Token expiry, flaky networks and tenant mix-ups should be handled before a user ever sees them.",
  },
  {
    title: "Reuse, then generalise",
    body: "Solve it once inside a product, then lift it into a shared utility the next project can trust.",
  },
];

export const impact = [
  {
    title: "Silent logouts, eliminated",
    body: "Replaced a broken session flow with httpOnly cookies, an Axios interceptor for token state sync and JWT pre-refresh.",
    tag: "HealthCube",
  },
  {
    title: "Two live domains, one clean setup",
    body: "Resolved CORS, Vite proxy targets and environment variables across the admin and patient apps.",
    tag: "Deployment",
  },
  {
    title: "One API client for every project",
    body: "Turned HealthCube's request layer into createApiClient, now used across Revocube's front-end work.",
    tag: "Shared platform",
  },
  {
    title: "Hospitals isolated by tenant",
    body: "Reusable ProtectedRoute, TenantEntry and Entry components keep each hospital's experience separate.",
    tag: "Architecture",
  },
  {
    title: "Smooth on iOS Safari",
    body: "Built scroll-driven experiences with Lenis and GSAP, falling back to native scroll and CSS view-timeline on mobile.",
    tag: "Seven Knots",
  },
  {
    title: "Onboarding that guides",
    body: "Added react-joyride product tours so first-time VoltGrid merchants find their way quickly.",
    tag: "VoltGrid",
  },
];
