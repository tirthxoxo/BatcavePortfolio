// Batcomputer dashboard data (TypeScript) — single source of truth for stats.
export interface DashStat { label: string; value: string; sub: string; wide?: boolean; }
export const DASH_STATS: DashStat[] = [
  { label: "MISSIONS", value: "8", sub: "Projects deployed" },
  { label: "ARSENAL", value: "35+", sub: "Technologies" },
  { label: "DSA SOLVED", value: "11", sub: "Java problems" },
  { label: "DEV AREAS", value: "4", sub: "Full-stack / Web / Android / Software" },
];
export const UI_STYLES: string[] = ["Neumorphism","Claymorphism","Brutalism","Maximalism","Glassmorphism","Minimalism","Premium Dark Glass"];
export interface QuickLink { label: string; href: string; }
export const QUICK_LINKS: QuickLink[] = [
  { label: "Professional Portfolio ↗", href: "https://tirthxoxo.github.io/" },
  { label: "Live Demos ↗", href: "https://tirthxoxo.github.io/demos/" },
  { label: "Orbit AI ↗", href: "https://tirthxoxo.github.io/orbit/" },
  { label: "Bhootu ↗", href: "https://tirthxoxo.github.io/bhootu/" },
  { label: "GitHub ↗", href: "https://github.com/tirthxoxo" },
];
