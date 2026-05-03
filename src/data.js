// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = ["Features", "How It Works", "Pricing", "Testimonials"];

// ─── Features ─────────────────────────────────────────────────────────────────
export const FEATURES = [
  { icon: "✦", title: "Smart Email Writing",     desc: "Context-aware AI crafts persuasive, on-brand emails tailored to your audience in seconds." },
  { icon: "◈", title: "Personalized Outreach",   desc: "Dynamic variables for name, company, role — feels handwritten even at massive scale." },
  { icon: "⊹", title: "Multi-tone Writing",       desc: "Switch between Formal, Casual, Bold or Empathetic tones in a single click." },
  { icon: "↺", title: "One-click Regenerate",     desc: "Not feeling a draft? Regenerate instantly. No retyping required." },
  { icon: "✓", title: "Grammar Optimization",    desc: "Built-in polish that removes awkward phrasing and sharpens every sentence." },
  { icon: "⤓", title: "Export & Copy Instantly", desc: "Copy to clipboard, download as .txt, or push directly to your CRM — done." },
];

// ─── How It Works Steps ───────────────────────────────────────────────────────
export const STEPS = [
  { num: "01", title: "Enter Your Prompt",       desc: "Describe your product, audience, and goal. Even one sentence is enough." },
  { num: "02", title: "AI Generates 3 Variants", desc: "Three distinct, high-converting email drafts with subject lines in ~2 seconds." },
  { num: "03", title: "Copy, Refine & Send",      desc: "Pick your favorite, refine with one-click improvements, then send or export." },
];

// ─── Stats / Metrics ──────────────────────────────────────────────────────────
export const METRICS = [
  { val: "50K+", label: "Emails Generated" },
  { val: "10K+", label: "Happy Users" },
  { val: "98%",  label: "Satisfaction Rate" },
  { val: "3×",   label: "Faster Workflow" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  { name: "Sarah Chen",   role: "Head of Growth · Prismatic", av: "SC", col: "#00f5ff", quote: "We replaced a 2-hour manual process with 10 minutes. Reply rates jumped 40% in the first month alone." },
  { name: "Marcus Osei",  role: "Founder · Stacklift",        av: "MO", col: "#8b5cf6", quote: "The tone presets alone are worth it. Each campaign feels bespoke even at scale — remarkable output quality." },
  { name: "Leila Nazari", role: "Sales Lead · Orbit CRM",     av: "LN", col: "#22d3ee", quote: "I was skeptical of AI email tools. This one genuinely changed my mind. Quality is leagues ahead of anything else." },
];

// ─── Pricing Plans ────────────────────────────────────────────────────────────
export const PLANS = [
  { name: "Starter",  price: "$0",  period: "forever",   highlight: false, cta: "Get Started Free", features: ["50 emails / month", "3 variants per generation", "Copy & export", "Basic tone modes"] },
  { name: "Pro",      price: "$19", period: "per month",  highlight: true,  cta: "Start Free Trial",  features: ["Unlimited emails", "Bulk CSV generation", "Custom tone training", "Priority generation", "API access"] },
  { name: "Business", price: "$79", period: "per month",  highlight: false, cta: "Contact Sales",     features: ["Everything in Pro", "Team seats (10+)", "Dedicated manager", "SLA & uptime", "White-label export"] },
];

// ─── Generator Options ────────────────────────────────────────────────────────
export const TONES      = ["Professional", "Casual", "Friendly", "Formal", "Persuasive"];
export const RECIPIENTS = ["Client", "Customer", "Boss", "Team", "Lead"];
export const EXAMPLES   = [
  "Write a cold outreach email for a SaaS project management tool targeting startup CTOs",
  "Write a follow-up after a product demo with a potential enterprise client",
  "Write an apology email to a customer about a delayed shipment",
];

// ─── Footer Columns ───────────────────────────────────────────────────────────
export const FOOTER_COLS = [
  { heading: "Product", links: ["Features", "How It Works", "Pricing", "Changelog"] },
  { heading: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { heading: "Legal",   links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
];
