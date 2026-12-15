/**
 * The comparison pages (/vs/<slug>, /compare). Every fact about another product comes from its
 * own public pages, or from the source named next to it, as they read on the date in CHECKED.
 * Write only what a source says: where a source is silent, leave the row out rather than
 * implying the other product lacks something. Re-check before a change in price or plans.
 */

import { TRIAL_DAYS } from "../lib/site";

export const CHECKED = "December 2026";

/** Shards' side of every table, so all comparisons stay in step with the pricing section. */
export const SHARDS = {
  builtFor: "Brand guidelines: colors, fonts, logos and the rules for using them, for people and AI tools",
  pricing: "€29 per editor / month billed yearly, €35 monthly. Viewers (up to 25) and AI agents free",
  free: `${TRIAL_DAYS}-day trial, no credit card`,
  agents: "One MCP endpoint with OAuth, on every plan; unlimited during the beta (fair use)",
  start: "Upload your PDF brand manual; you choose what to keep",
  agencies: "Agency staff work in client spaces for free; partners earn 20% of client payments for 12 months",
  hosting: "Made in Brussels, data hosted in the EU",
} as const;

export type Row = { label: string; shards: string; them: string };
export type Source = { label: string; url: string };

export type Competitor = {
  slug: string;
  name: string;
  /** One fair sentence on what the product is. */
  summary: string;
  /** Rows where both sides are known. */
  rows: Row[];
  /** When the other product is the better choice: said plainly. */
  pickThem: string[];
  /** Where Shards differs, stated as what Shards does. */
  pickShards: string[];
  sources: Source[];
};

export const COMPETITORS: Competitor[] = [
  {
    slug: "frontify",
    name: "Frontify",
    summary:
      "Frontify is an enterprise brand management platform: brand guidelines, a full digital asset library, templates and a brand assistant, with an MCP server for AI tools.",
    rows: [
      {
        label: "Built for",
        shards: SHARDS.builtFor,
        them: "Enterprise brand management: guidelines, digital asset management (DAM) and templates",
      },
      {
        label: "Pricing",
        shards: SHARDS.pricing,
        them: "Quote-based, priced by monthly active users. Vendr's purchase data puts the median buyer at about $31,700 a year",
      },
      { label: "Free option", shards: SHARDS.free, them: "No free plan listed; quote on request" },
      {
        label: "AI agents",
        shards: SHARDS.agents,
        them: "MCP server in beta, around 50 tools; an account admin turns it on",
      },
    ],
    pickThem: [
      "You need a full digital asset library, with approvals and templates, for a large marketing organization.",
      "You want one enterprise vendor for brand portal, assets and creative workflows, and a sales-led rollout.",
    ],
    pickShards: [
      "You want published prices and to start today: €29 per editor, with viewers and AI agents free.",
      "Your developers need the brand as code: DTCG tokens, CSS variables and brand.md from the same source.",
      "You start from a PDF manual: upload it and keep what Shards finds.",
      "You are an agency handing brands over to clients, or a team that wants its data hosted in the EU.",
    ],
    sources: [
      { label: "Frontify pricing", url: "https://www.frontify.com/en/pricing" },
      { label: "Frontify MCP (beta), help center", url: "https://help.frontify.com/en/articles/14787214-frontify-mcp-beta" },
      { label: "Frontify on Vendr", url: "https://www.vendr.com/marketplace/frontify" },
    ],
  },
  {
    slug: "zeroheight",
    name: "zeroheight",
    summary:
      "zeroheight is a design system documentation platform for product teams, with styleguides, design tokens, connections to design tools, and an MCP server on every plan.",
    rows: [
      {
        label: "Built for",
        shards: SHARDS.builtFor,
        them: "Design system documentation for product teams: styleguides, components and tokens",
      },
      {
        label: "Pricing",
        shards: SHARDS.pricing,
        them: "Free for 1 editor; Starter $49 per editor / month, up to 5 editors; Enterprise custom",
      },
      { label: "Free option", shards: SHARDS.free, them: "Free plan: 1 editor, 1 styleguide, 1 token set; 14-day Starter trial" },
      {
        label: "AI agents",
        shards: SHARDS.agents,
        them: "MCP on every plan: 500 calls a month on Free and Starter, faster search on Enterprise",
      },
    ],
    pickThem: [
      "You document a product design system: components, code and usage, next to your design tools.",
      "Your product designers and engineers are the main readers, and the styleguide site is the deliverable.",
    ],
    pickShards: [
      "Your brand is the deliverable: logos with usage rules, colors, type and do's and don'ts.",
      "Marketing, agencies and AI tools read it as much as developers do; viewers and agents are free.",
      "You start from a PDF manual: upload it and keep what Shards finds.",
      "You want agent access without a monthly call cap during the beta, and data hosted in the EU.",
    ],
    sources: [{ label: "zeroheight pricing", url: "https://zeroheight.com/pricing" }],
  },
  {
    slug: "supernova",
    name: "Supernova",
    summary:
      "Supernova is a design system platform for product teams: tokens, components and documentation from Figma and Storybook, code exporters, and an agent with MCP servers.",
    rows: [
      {
        label: "Built for",
        shards: SHARDS.builtFor,
        them: "Product design systems: tokens, components and docs, with Figma and Storybook data sources",
      },
      {
        label: "Pricing",
        shards: SHARDS.pricing,
        them: "Starter free (3 editors, 1 design system); Pro $199 / month (10 editors, 2 design systems); Enterprise custom",
      },
      { label: "Free option", shards: SHARDS.free, them: "Starter plan, free: 3 editors, 1 design system" },
      {
        label: "AI agents",
        shards: SHARDS.agents,
        them: "Supernova Agent and MCP servers on every plan, including editing via MCP",
      },
    ],
    pickThem: [
      "You run a product design system fed from Figma and Storybook, and want code exporters and automation pipelines.",
      "A free plan for up to three editors covers your team.",
    ],
    pickShards: [
      "You manage a brand rather than a component library: logos, colors, type and usage rules.",
      "You start from a PDF manual: upload it and keep what Shards finds.",
      "You pay per editor, from €29, while viewers and AI agents read for free.",
      "You are an agency with many client brands, or you want data hosted in the EU.",
    ],
    sources: [{ label: "Supernova pricing", url: "https://supernova.io/pricing" }],
  },
  {
    slug: "corebook",
    name: "Corebook",
    summary:
      "Corebook is an online brand guidelines platform with a brand asset library, a studio plan for agencies, and Brand Guardian, a custom GPT that syncs your guidelines.",
    rows: [
      {
        label: "Built for",
        shards: SHARDS.builtFor,
        them: "Online brand guidelines with customizable layouts and a brand asset library",
      },
      {
        label: "Pricing",
        shards: SHARDS.pricing,
        them: "Brand New $119 / month billed yearly, Brand Premium $266 / month, Brand Gem custom",
      },
      { label: "Free option", shards: SHARDS.free, them: "No free plan listed" },
      {
        label: "Agencies",
        shards: SHARDS.agencies,
        them: "Corebook Studio: from $69 / month, or a lifetime license; clients publish on a brand owner plan",
      },
      {
        label: "AI",
        shards: SHARDS.agents,
        them: "Brand Guardian: a custom GPT that syncs your online guidelines from a URL",
      },
    ],
    pickThem: [
      "You want a highly customized brand guidelines site, with your own layout and domain.",
      "You are an agency that prefers a one-time lifetime license for its studio.",
    ],
    pickShards: [
      "Your brand should reach any MCP tool, Claude, ChatGPT, Cursor and others, with rules stored as data.",
      "Developers need the brand as code: DTCG tokens, CSS variables and brand.md.",
      "You start from a PDF manual: upload it and keep what Shards finds.",
      "You pay per editor, from €29 a month, with viewers and AI agents free, and data hosted in the EU.",
    ],
    sources: [
      { label: "Corebook prices for brand owners", url: "https://corebook.io/price/brand-owners" },
      { label: "Corebook prices for agencies", url: "https://www.corebook.io/price/agencies" },
      { label: "Corebook on PricingSaaS", url: "https://pricingsaas.com/companies/corebook" },
      { label: "Corebook Brand Guardian", url: "https://www.corebook.io/whats-new/how-to-create-your-own-gpt-brand-guardian" },
    ],
  },
  {
    slug: "standards",
    name: "Standards",
    summary:
      "Standards is a brand guidelines platform for agencies and in-house teams, with published guideline sites and access for AI agents.",
    rows: [
      {
        label: "Built for",
        shards: SHARDS.builtFor,
        them: "Brand guideline sites, for individuals, agencies and in-house brand teams",
      },
      {
        label: "Pricing",
        shards: SHARDS.pricing,
        them: "Pro from $40 / month with 2 seats, extra seats from $20 / month; Enterprise custom",
      },
      {
        label: "AI agents",
        shards: SHARDS.agents,
        them: "Guidelines reach agents through standards.md, MCP or API (Matchstic, July 2026)",
      },
    ],
    pickThem: [
      "You want a polished, public brand guidelines website as the main deliverable.",
      "Two seats cover your team and you prefer a flat starting price.",
    ],
    pickShards: [
      "Developers need the brand as code: DTCG tokens, CSS variables and brand.md, with aliases kept.",
      "Every text and background pair gets a WCAG score, with a fix from your own palette.",
      "You start from a PDF manual: upload it and keep what Shards finds.",
      "Viewers and AI agents are free, agency staff work in client spaces for free, and data is hosted in the EU.",
    ],
    sources: [
      { label: "Standards pricing", url: "https://standards.site/pricing" },
      { label: "Matchstic: AI-ready brand guidelines software, 2026", url: "https://learn.matchstic.com/ai-ready-brand-guidelines-software-the-2026-rankings" },
    ],
  },
];
