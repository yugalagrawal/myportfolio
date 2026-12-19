// ─────────────────────────────────────────────────────────
//  EDIT THIS FILE to update your work experience
//  Source of truth: the resume (YugalAgarwal_Resume.pdf)
//  - `keywords` (exactly 3, industry / ecosystem names) show on the timeline cards
//  - `description` + 3 short `bullets` show in the details view
//    (wrap a phrase in **double asterisks** to emphasise it)
//  - the resume download button in the details view links to the full story
// ─────────────────────────────────────────────────────────

export interface ExperienceItem {
  company:     string;
  role:        string;
  /** Shorter title for the timeline card; the details view shows the full `role`. */
  cardRole?:   string;
  period:      string;
  location:    string;
  type:        "Full-time" | "Contract" | "Intern" | "Founder";
  keywords:    string[];
  description: string;
  bullets:     string[];
  current?:    boolean;
  url?:        string;
}

/**
 * Small one-line markers on the timeline (not cards).
 * `date` ("Mon YYYY") only decides where the marker sits in the list; it is not displayed.
 */
export interface Milestone {
  label:  string;
  detail: string;
  date:   string;
  icon:   "education" | "work" | "mentor";
}

export const milestones: Milestone[] = [
  { label: "Mentor (Data/Product) at My Analytics School", detail: "1 yr 6 months · Freelance", date: "Jun 2026", icon: "mentor" },
  { label: "Graduated from IIT (BHU) '23", detail: "CGPA 8.51",  date: "May 2023", icon: "education" },
  { label: "PM Intern at eSamudaay",       detail: "9 months",   date: "Apr 2023", icon: "work" },
];

export const experience: ExperienceItem[] = [
  {
    company:     "LetsTransport",
    role:        "AI Product Manager",
    period:      "May 2026 – Present",
    location:    "Bengaluru, India",
    type:        "Full-time",
    current:     true,
    keywords:    ["Logistics", "Applied AI", "B2B Platforms"],
    description: "Driving AI-enabled operations and a ground-up PTL logistics platform.",
    bullets: [
      "**Built the 0→1 PTL platform FLOW** from scratch with 2 APMs and 5 developers — grew volume **$0.2M → $1M+/month**, cut lost/damage **26% → 1%** and lifted truck utilization **40% → 85%+**.",
      "**Automated invoicing & compliance** for **$40M+** of annual FTL billing (100+ formats, 20+ pricing rules): **75%+ adoption in 2 months**, 9/10 satisfaction, DSO **97 → 76 days**.",
      "**Shipped the Partner-app marketplace** — load-discovery filters, multi-stop booking, bidding and a community feed — plus a referral loop: session time **tripled to 11m 15s** and **1,000+ active transporters in 3 months**.",
    ],
    url: "https://www.letstransport.team",
  },
  {
    company:     "Media.net",
    role:        "Sr. Product Analyst",
    period:      "Jun 2023 – May 2026",
    location:    "Bengaluru, India",
    type:        "Full-time",
    keywords:    ["AdTech", "RTB", "Data Platforms"],
    description: "Product owner for the internal data platform behind bidding and keyword decisions.",
    bullets: [
      "**Cut roadmap-to-ship time 20%** by turning auction-level signals into structured PRDs for the data-intelligence platform.",
      "**Launched the 0→1 Diversity/Relevance Score** for RTB bidding (PoC → production): **$8K/week** saved and a **4%** cut in bidding overhead.",
      "**Built a pre-bidding workflow & Bid Multiplier** that surfaced **$5K/week** of seller opportunities and removed **15 hrs/week** of manual audits (~90% adoption); RCAs cut **~15%** cost wastage.",
    ],
    url: "https://www.media.net",
  },
  {
    company:     "Nogozo Private Limited",
    role:        "Founder",
    period:      "Jun 2020 – Mar 2023",
    location:    "Agra, Uttar Pradesh",
    type:        "Founder",
    keywords:    ["eCommerce", "Startup India", "Shark Tank India"],
    description: "Founded a books marketplace and grew it into a merchant and logistics suite.",
    bullets: [
      "**Scaled to 10K+ users**, ~**52K orders** and **INR 3Cr+ GMV** with no marketing spend, leading a 12-member team.",
      "**Won an INR 5L UP Government grant** and incubation at **Sparkle, Mathura**; built three revenue streams to ~**INR 5L** net revenue.",
      "**Reached the Shark Tank India Season 1 pre-finals.**",
    ],
    url: "https://www.nogozo.com",
  },
];
