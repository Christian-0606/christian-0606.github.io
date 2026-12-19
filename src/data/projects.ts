// Hand-written projects list (SPEC.md §7.3). List order is display order.
// Add a project by adding an entry. If you set `image`, `imageAlt` is required (the type enforces it).
import type { ImageMetadata } from "astro";

export type Project = {
  title: string;
  blurb: string;
  repo: string;
  live?: string;
  tags?: string[];
} & ({ image?: undefined; imageAlt?: undefined } | { image: ImageMetadata; imageAlt: string });

export const projects: Project[] = [
  {
    title: "Personal website",
    blurb: "My own site, designed and built from scratch with Astro and hosted on GitHub Pages.",
    repo: "https://github.com/Christian-0606/christian-0606.github.io",
    live: "https://christian-0606.github.io",
    tags: ["Astro", "TypeScript", "CSS"],
  },
];
