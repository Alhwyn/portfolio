export const eventsPageDescription =
  "Events hosted by Alhwyn — Grok Bot meetups, Scrapyard Victoria, Cursor hackathons, cafes, and game nights.";

export type PortfolioEvent = {
  id: string;
  title: string;
  /** Short one-line blurb under the cover caption */
  description?: string;
  /** Public site shown under the caption instead of the blurb */
  href?: string;
  image?: string;
  /** Solid cover when no image — muted, intentional palette */
  coverColor: string;
  coverTextColor?: string;
  /** ISO date (YYYY-MM-DD) for sorting / tooling */
  date: string;
  /** Short display label, e.g. "Mar 2025" or "Aug 22, 2026" */
  dateLabel: string;
  status: "hosted" | "upcoming";
};

export function eventHrefLabel(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

export const events: PortfolioEvent[] = [
  {
    id: "grok-bot-growth-meetup",
    title: "Grok Bot Growth & Product Meetup",
    description: "Side-project growth with Grok Bot, then time to build",
    image: "/image/events/grokbot-growth-meetup.webp",
    coverColor: "#000000",
    coverTextColor: "#f4f4f2",
    date: "2027-01-21",
    dateLabel: "Jan 21, 2027",
    status: "upcoming",
  },
  {
    id: "grok-bot-meetup",
    title: "Grok Bot Meetup",
    description: "Grok Bot build night at Swans Pub in Victoria",
    image: "/image/events/grokbot-meetup.webp",
    coverColor: "#000000",
    coverTextColor: "#f4f4f2",
    date: "2026-09-21",
    dateLabel: "Sep 21, 2026",
    status: "hosted",
  },
  {
    id: "cursor-codechella-hackathon",
    title: "Cursor Codechella Hackathon",
    href: "https://www.cursorvictoria.com",
    image: "/image/events/cursor-codechella.webp",
    coverColor: "#F2F2EE",
    coverTextColor: "#1c1814",
    date: "2026-08-22",
    dateLabel: "Aug 22, 2026",
    status: "hosted",
  },
  {
    id: "planetscale-boards-game-night",
    title: "Planetscale Boards Game Night",
    description:
      "Board games night with the PlanetScale crew. Victoria carried me and only brought mahjong.",
    image: "/image/events/planetscale-game-night.webp",
    coverColor: "#0a0a0a",
    coverTextColor: "#c8f542",
    date: "2026-06-22",
    dateLabel: "Jun 22, 2026",
    status: "hosted",
  },
  {
    id: "cursor-cafe",
    title: "Cursor Cafe",
    description: "Casual Cursor hangout and cafe meetup in Victoria",
    image: "/image/events/cursor-cafe.webp",
    coverColor: "#3d2c24",
    coverTextColor: "#f0e6dc",
    date: "2025-12-13",
    dateLabel: "Dec 13, 2025",
    status: "hosted",
  },
  {
    id: "cursor-victoria-hackathon",
    title: "Cursor Victoria Hackathon",
    description: "Local Cursor hackathon bringing Victoria builders together",
    image: "/image/events/cursor-victoria.webp",
    coverColor: "#111111",
    coverTextColor: "#f4f4f2",
    date: "2025-09-26",
    dateLabel: "Sep 26, 2025",
    status: "hosted",
  },
  {
    id: "scrapyard-victoria",
    title: "Scrapyard Victoria",
    description: "Hardware scrapyard hackathon with Hack Club Victoria",
    image: "/image/scrapyardvictoria.webp",
    coverColor: "#327e79",
    coverTextColor: "#f4f4f2",
    date: "2025-03-16",
    dateLabel: "Mar 16, 2025",
    status: "hosted",
  },
];
