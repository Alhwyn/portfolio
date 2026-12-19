import type { ProjectListItem } from "@/components/ProjectList";

export const MATH_WARS_ROBLOX_URL =
  "https://www.roblox.com/games/107994348663960/Math-Wars";

export type ProjectPreviewMediaItem = {
  src: string;
  alt: string;
  type?: "image" | "video";
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  blurb?: string;
  tools?: string;
  stack?: string;
  url?: string;
  description: string;
  previewSrc?: string;
  previewType?: "video" | "image" | "carousel";
  previewFrame?: "flat" | "wide";
  previewImages?: ProjectPreviewMediaItem[];
};

export const HOME_PROJECT_SLUGS = ["math-wars", "photobomb", "canlii-mcp"] as const;

export const PROJECTS: Project[] = [
  {
    slug: "math-wars",
    title: "Math Wars",
    year: "2026",
    tools: "Roblox, Luau",
    url: MATH_WARS_ROBLOX_URL,
    description:
      "Math Wars is the Roblox graph-shot arena I shipped on a new account. It crossed 10M+ views in under a week.",
    previewType: "carousel",
    previewFrame: "wide",
    previewImages: [
      { src: "/image/math-wars/banner.webp", alt: "Math Wars" },
      { src: "/image/math-wars/character.webp", alt: "Math Wars" },
      { src: "/image/math-wars/gameplay.webp", alt: "Math Wars" },
    ],
  },
  {
    slug: "photobomb",
    title: "PhotoBomb",
    year: "2026",
    blurb: "Cards against humanity but you use your camera roll. 5k+ users",
    tools: "React Native, Expo, Rust, AWS",
    stack:
      "Built in React Native with a Rust backend, deployed on AWS using EC2 and RDS.",
    url: "https://photobomb.online",
    description:
      "PhotoBomb is a multiplayer photo party game for 3 to 12 players. Similar to Cards Against Humanity, each round we randomly choose a prompt from a selection of 1 to 7 prompts, and players take turns sharing photos that best match the prompt. The group votes on the funniest or most creative submission to decide the winner. Visit photobomb.online to check it out.",
    previewType: "carousel",
    previewFrame: "flat",
    previewImages: [
      {
        src: "/video/photobomb_demo.mp4",
        alt: "PhotoBomb demo",
        type: "video",
      },
      {
        src: "/image/photobomb/image-1.webp",
        alt: "PhotoBomb select a prompt",
      },
      {
        src: "/image/photobomb/image-2.webp",
        alt: "PhotoBomb prompter chooses the photo",
      },
      {
        src: "/image/photobomb/image-3.webp",
        alt: "PhotoBomb gameplay",
      },
      {
        src: "/image/photobomb/image-4.webp",
        alt: "PhotoBomb app screen",
      },
    ],
  },
  {
    slug: "canlii-mcp",
    title: "CanLII MCP",
    year: "2025",
    tools: "TypeScript, Cloudflare Workers, CanLii API, MCP Protocol",
    url: "https://github.com/alhwyn/canlii-mcp",
    description:
      "A Model Context Protocol (MCP) server for Canadian legal research. Integrates with the CanLII database to give AI assistants access to Canadian case law, statutes, and legal resources. Built with TypeScript and deployed on Cloudflare Workers.",
    previewType: "video",
    previewSrc: "/video/law_demo.mp4",
  },
];

export function getProjectsForList(slugs: readonly string[]): ProjectListItem[] {
  return slugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is Project => p !== undefined)
    .map((p) => ({
      id: p.slug,
      title: p.title,
      year: p.year,
      previewSrc: p.previewSrc ?? p.previewImages?.[0]?.src,
      previewType: p.previewType ?? "image",
      previewFrame: p.previewFrame ?? "flat",
      previewImages: p.previewImages,
      blurb: p.blurb,
      stack: p.stack,
      href: p.url,
    }));
}
