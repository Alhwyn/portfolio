export const siteUrl = "https://alhwyn.com";

export const personName = "Alhwyn Geonzon";

export const personLine = "I'm 19. I like building software and doing events.";

export const personWorkSummary =
  "Portfolio showing my projects and hackathons. Mix of games, AI stuff, and random builds—mostly things I shipped for fun or events around Victoria. I host events and hackathons.";

export const mathWarsLine =
  "Grew a game to 110,000+ users with 23M+ views in a month (Math Wars).";

export const patchProfileUrl = "https://patch.gg/@alhwyn";

export type PersonFactSegment =
  | { readonly type: "text"; readonly text: string }
  | { readonly type: "link"; readonly label: string; readonly href: string };

export type PersonFact = string | readonly PersonFactSegment[];

export function personFactText(fact: PersonFact): string {
  if (typeof fact === "string") return fact;
  return fact
    .map((segment) => {
      switch (segment.type) {
        case "text":
          return segment.text;
        case "link":
          return segment.label;
        default: {
          const exhaustive: never = segment;
          return exhaustive;
        }
      }
    })
    .join("");
}

export const personFacts: readonly PersonFact[] = [
  personLine,
  "I've hosted a SpaceXSI event.",
  mathWarsLine,
  [
    { type: "text", text: "Love making browser games, part of the " },
    { type: "link", label: "patch.gg", href: patchProfileUrl },
    { type: "text", text: " Builders Fund." },
  ],
  "I'm based in Victoria, BC on Vancouver Island, Canada.",
  "email me here alhwyn@alhwyn.com",
];

export const publicProfiles = [
  { label: "Github", href: "https://github.com/alhwyn" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/alhwyn" },
  { label: "X", href: "https://x.com/alhwyn" },
] as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personName,
  url: siteUrl,
  sameAs: publicProfiles.map((profile) => profile.href),
};
