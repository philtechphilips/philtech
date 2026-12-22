// All copy and lists on the page. Started from the Figma file; projects follow the portfolio at pelumiisola.tech.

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
  /** Homepage screenshot, ideally 1440×1163 (the tile's 520×420 shape). */
  image: string;
  /** Live URL or case study. Leave empty when there's nothing public to open. */
  href?: string;
};

/** Large tiles, two per row. */
export const PROJECTS: Project[] = [
  { name: "Ṣùkúù", category: "Product design", image: "/work/sukuu.png" },
  { name: "Paxform", category: "Web app", image: "/work/paxform.jpg", href: "https://paxform.com/" },
  { name: "VPSPilot", category: "Cloud & DevOps", image: "/work/vpspilot.jpg", href: "https://vpspilot-app.pelumiisola.tech/" },
  { name: "SynqDB", category: "Developer tool", image: "/work/synqdb.jpg", href: "https://synqdb.live/" },
  { name: "Offerra", category: "AI tool", image: "/work/offerra.jpg", href: "https://offerra.click/" },
  { name: "Reyts", category: "Fintech app", image: "/work/reyts.jpg", href: "https://reyts.com/" },
  { name: "Autofill AI", category: "AI tool", image: "/work/autofill.jpg", href: "https://www.autofill.live/" },
  { name: "Firacard", category: "Web app", image: "/work/firacard.jpg", href: "https://firacard.com/" },
];

/** Smaller tiles under "More projects"; the first six show until "Show all". */
export const MORE_PROJECTS: Project[] = [
  { name: "The Iris Co.", category: "Website", image: "/work/iris-co.jpg", href: "https://theirisco.africa/" },
  { name: "Aralya", category: "Web app", image: "/work/aralya.jpg", href: "https://www.aralya.ph/" },
  { name: "Square Angle", category: "Website", image: "/work/square-angle.jpg", href: "https://squareangle.nl/" },
  { name: "CreatorXDeal", category: "Marketplace", image: "/work/creatorxdeal.jpg", href: "https://www.creatorxdeal.com/" },
  { name: "69 Agency", category: "Website", image: "/work/69-agency.jpg", href: "https://69agency.co.uk/" },
  { name: "Agape Baptist College", category: "Website", image: "/work/agape.jpg", href: "https://www.agapebaptistcollege.com.ng/" },
  { name: "Visibill Hub", category: "Website", image: "/work/visibill-hub.jpg", href: "https://www.visibillhub.com/" },
  // No links: 69entertainment.com has a broken SSL certificate and
  // peopleadvisor.org is suspended by its host. Add them back once they're live.
  { name: "69 Entertainment", category: "Website", image: "/work/69-entertainment.jpg" },
  { name: "Peoples Advisor", category: "Website", image: "/work/peoples-advisor.jpg" },
  // Internal tools: only the sign-in screen is public, so no links.
  { name: "Scan If Hurt", category: "Admin portal", image: "/work/scan-if-hurt.jpg" },
  { name: "Ruthless Engine", category: "Web app", image: "/work/ruthless-engine.jpg" },
  { name: "Pagio CRM", category: "Web app", image: "/work/pagio-crm.jpg" },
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
  NGN: ["₦500k – ₦1m", "₦1m – ₦2.5m", "₦2.5m – ₦5m", "₦5m – ₦10m"],
  USD: ["Under $1k", "$1k – $2.5k", "$2.5k – $5k", "$5k – $10k"],
} as const;

export type Currency = keyof typeof BUDGETS;

/** Last budget chip: lets visitors type their own figure instead of a range. */
export const CUSTOM_BUDGET = "Custom amount";

/* ── Contact details ───────────────────────────────────────────────────────── */

/**
 * Where the contact form goes. "whatsapp" opens a chat with the enquiry filled
 * in; "email" sends it through Resend (needs RESEND_API_KEY, see README).
 */
export const CONTACT_CHANNEL: "whatsapp" | "email" = "whatsapp";

/** Country code + number, digits only, as wa.me links need it. */
export const WHATSAPP_NUMBER = "2347063623539";
export const PHONE = { display: "+234 706 362 3539", href: "tel:+2347063623539" } as const;

const ADDRESS_TEXT = "1, Olayiwola Olajide Street, Ikotun, Lagos, Nigeria";
export const ADDRESS = {
  text: ADDRESS_TEXT,
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_TEXT)}`,
} as const;
/** Pre-filled text for the "Chat on WhatsApp" buttons. */
export const WHATSAPP_GREETING = "Hi Philtech, I’d like to talk about a project.";

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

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
      { label: "WhatsApp", href: whatsappLink(WHATSAPP_GREETING) },
      { label: "Call us", href: PHONE.href },
      { label: "LinkedIn", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "X", href: "#" },
    ],
  },
] as const;
