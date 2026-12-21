// All copy and lists on the page, as they appear in the Figma file.

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_WORDS = ["design", "build", "ship"] as const;

export const ABOUT_STATEMENT =
  "We turn ideas into digital products that win customers, earn trust and keep competitors guessing.";

export type Project = {
  name: string;
  category: string;
  image: string;
  /** Live URL or case study. Leave empty until there is one to link to. */
  href?: string;
};

export const PROJECTS: Project[] = [
  { name: "Ṣùkúù", category: "Product design", image: "/work/sukuu.png" },
  { name: "Paxform", category: "Web app", image: "/work/paxform.png" },
  { name: "VPSPilot", category: "Cloud & DevOps", image: "/work/vpspilot.png" },
  { name: "Firacard", category: "Web app", image: "/work/firacard.png" },
  { name: "Offerra", category: "Web app", image: "/work/offerra.png" },
  { name: "Autofill AI", category: "AI tool", image: "/work/autofill.png" },
];

export type ProcessStep = {
  title: string;
  body: string;
  /** Who owns the step: the client ("you"), Philtech ("us") or both. */
  side: "you" | "us" | "both";
  /** Milestones get the large ringed dot on the timeline. */
  milestone: boolean;
};

export const PROCESS_STEPS: ProcessStep[] = [
  { title: "Discovery call", body: "We talk through your goals, your users and your timeline.", side: "both", milestone: true },
  { title: "Share your brief", body: "Docs, references and access: anything that helps us start fast.", side: "you", milestone: false },
  { title: "Proposal & quote", body: "A fixed scope, timeline and price, agreed in writing.", side: "us", milestone: true },
  { title: "UX & wireframes", body: "Flows and structure first, before colour and polish.", side: "us", milestone: false },
  { title: "Feedback round", body: "You review the direction and we refine it together.", side: "you", milestone: false },
  { title: "UI design & prototype", body: "The full design, clickable and ready to test.", side: "us", milestone: true },
  { title: "Development", body: "Weekly builds on a staging link you can open anytime.", side: "us", milestone: false },
  { title: "Testing & sign-off", body: "You test with real data and give the final go.", side: "you", milestone: false },
  { title: "Launch & support", body: "We deploy, monitor and stay on hand after launch.", side: "us", milestone: true },
];

export const STUDIO_PARAGRAPH =
  "Philtech brings product design, software engineering and cloud infrastructure into one team. You get one point of contact, one clear plan and a product that holds up after launch.";

export const VALUES = [
  { title: "One team", body: "Design and code under one roof, so nothing gets lost in handover." },
  { title: "Clear quotes", body: "Scope, timeline and price agreed before any work starts." },
  { title: "Here after launch", body: "Support, monitoring and improvements whenever you need them." },
] as const;

export const SERVICE_OPTIONS = ["UI/UX design", "Web app", "Mobile app", "Cloud & DevOps", "Not sure yet"] as const;

export const BUDGETS = {
  NGN: ["₦500k – ₦2m", "₦2m – ₦5m", "₦5m – ₦10m", "₦10m+"],
  USD: ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+"],
} as const;

export type Currency = keyof typeof BUDGETS;

export const FOOTER_TOGGLE = ["UI/UX", "Web", "Mobile", "Cloud"] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "Services",
    links: [
      { label: "UI/UX Design", href: "#services" },
      { label: "Web Apps", href: "#services" },
      { label: "Mobile Apps", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Talk to us",
    // TODO: replace "#" with the real LinkedIn, Instagram and X profile URLs.
    links: [
      { label: "Book a call", href: "#contact" },
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "X", href: "#" },
    ],
  },
] as const;
