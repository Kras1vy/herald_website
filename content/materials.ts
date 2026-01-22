export type MarketingMaterial = {
  id: string;
  title: string;
  description: string;
  kind: "deck" | "one-pager" | "case-study" | "security" | "demo";
  href: string;
};

export const materials: MarketingMaterial[] = [
  {
    id: "overview-deck",
    title: "Herald Overview Deck",
    description: "High-level product narrative for banking stakeholders.",
    kind: "deck",
    href: "#",
  },
  {
    id: "one-pager",
    title: "Corporate Credit Monitoring — One-pager",
    description: "Problem, approach, outcomes, and deployment model in one page.",
    kind: "one-pager",
    href: "#",
  },
  {
    id: "security-summary",
    title: "Security & Compliance (Summary)",
    description: "A lightweight security overview for procurement and risk teams.",
    kind: "security",
    href: "#",
  },
  {
    id: "demo-script",
    title: "Demo Script",
    description: "A structured demo flow aligned to underwriting + portfolio workflows.",
    kind: "demo",
    href: "#",
  },
];
