export const siteUrl = "https://alhwyn.com";

export const personName = "Alhwyn Geonzon";

export const contactEmail = "alhwyn@alhwyn.com";

export const personLine = "I'm 19. I like building software and doing events.";

export const personWorkSummary =
  "Portfolio showing my projects and hackathons. Mix of games, AI stuff, and random builds—mostly things I shipped for fun or events around Victoria. I host events and hackathons.";

export const mathWarsLine =
  "Grew a game to 110,000+ users with 18M views in a month (Math Wars).";

export const personFacts = [
  personLine,
  "I've hosted a SpaceXSI event.",
  mathWarsLine,
  "Currently making a game with a friend.",
  "I'm based in Victoria, BC on Vancouver Island, Canada.",
] as const;

export const publicProfiles = [
  { label: "x.com/alhwyn", href: "https://x.com/alhwyn" },
  { label: "linkedin.com/alhwyn", href: "https://www.linkedin.com/in/alhwyn" },
  { label: "github.com/alhwyn", href: "https://github.com/Alhwyn" },
] as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personName,
  url: siteUrl,
  email: contactEmail,
  sameAs: publicProfiles.map((profile) => profile.href),
};
