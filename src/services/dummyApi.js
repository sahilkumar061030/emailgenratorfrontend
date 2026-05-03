// ─── dummyApi.js ──────────────────────────────────────────────────────────────
// Frontend-only dummy email generation service.
// Falls back to Claude API if available; otherwise uses template-based generation.

// ─── Email templates by type ──────────────────────────────────────────────────
const TEMPLATES = {
  sales: {
    subject: (p) => `Transform Your ${p.keyword} — See How Teams Win`,
    body: (p) => `Hi ${p.recipient},\n\nI've been following ${p.company || "your company"}'s growth and noticed you're scaling your ${p.keyword || "sales"} operations.\n\nWe help teams like yours generate 3× more qualified pipeline — without adding headcount. Our AI handles personalization at scale so your reps can focus on closing.\n\nWould a quick 15-minute call this week make sense? I can share exactly how we've helped similar teams.\n\nBest,\n[Your Name]`,
  },
  "cold outreach": {
    subject: (p) => `Quick question about ${p.keyword || "your outreach"}`,
    body: (p) => `Hi ${p.recipient},\n\nI came across your work at ${p.company || "your company"} and was genuinely impressed by your approach to ${p.keyword || "growth"}.\n\nI'm reaching out because we've built something that directly solves the biggest bottleneck in ${p.keyword || "email outreach"} — and I think it'd be valuable for your team.\n\nWould you be open to a brief chat? I promise to keep it under 15 minutes and only move forward if it's a clear fit.\n\nThanks for your time,\n[Your Name]`,
  },
  "follow up": {
    subject: (p) => `Following up — ${p.keyword || "our last conversation"}`,
    body: (p) => `Hi ${p.recipient},\n\nI wanted to follow up on our conversation last week about ${p.keyword || "your goals"}.\n\nI know inboxes get busy, so I'll be brief: I believe we can genuinely help you achieve ${p.keyword || "your targets"} faster than you expect.\n\nIf you're still interested, I'd love to schedule 20 minutes to walk through a personalized demo. What does your calendar look like this week?\n\nLooking forward to hearing from you,\n[Your Name]`,
  },
  apology: {
    subject: (p) => `We're sorry — and here's what we're doing about it`,
    body: (p) => `Hi ${p.recipient},\n\nI want to personally apologize for ${p.keyword || "the recent issue"} — this is not the experience we strive to deliver, and I completely understand your frustration.\n\nWe've identified the root cause and have taken immediate steps to ensure it doesn't happen again. As a gesture of goodwill, I'd like to offer you [compensation/resolution].\n\nYour trust means everything to us. Please don't hesitate to reach out directly — I'll personally ensure your next experience reflects the standard you deserve.\n\nSincerely,\n[Your Name]`,
  },
  "thank you": {
    subject: (p) => `Thank you, ${p.recipient} — you made this possible`,
    body: (p) => `Hi ${p.recipient},\n\nI just wanted to take a moment to genuinely thank you for ${p.keyword || "your support and partnership"}.\n\nYour trust and collaboration have been instrumental in helping us achieve ${p.keyword || "our shared goals"}, and I don't take that lightly.\n\nIf there's ever anything I can do to support you in return, please don't hesitate to ask. I'm always in your corner.\n\nWith gratitude,\n[Your Name]`,
  },
  reminder: {
    subject: (p) => `Friendly reminder: ${p.keyword || "action needed"}`,
    body: (p) => `Hi ${p.recipient},\n\nJust a quick, friendly reminder about ${p.keyword || "the upcoming deadline or action item"}.\n\nI know things get busy — I just wanted to make sure this doesn't slip through the cracks, as it's time-sensitive.\n\nPlease let me know if you need any assistance or have questions. Happy to help make this as easy as possible.\n\nThanks so much,\n[Your Name]`,
  },
  "meeting request": {
    subject: (p) => `15 minutes this week? — ${p.keyword || "quick sync"}`,
    body: (p) => `Hi ${p.recipient},\n\nI'd love to connect for a quick 15-minute call to discuss ${p.keyword || "a potential collaboration"}.\n\nI have a few ideas I think you'll find genuinely interesting — and I promise to respect your time completely.\n\nAre you free anytime Tuesday or Thursday this week? If those don't work, feel free to grab a time that suits you here: [Calendar Link]\n\nLooking forward to it,\n[Your Name]`,
  },
  marketing: {
    subject: (p) => `${p.keyword || "Your product"} just got smarter — see what's new`,
    body: (p) => `Hi ${p.recipient},\n\nWe've been working on something big — and we think you're going to love it.\n\nIntroducing ${p.keyword || "our latest feature"}: designed specifically for teams who want to move faster without sacrificing quality.\n\nHere's what it means for you:\n• [Benefit 1]\n• [Benefit 2]\n• [Benefit 3]\n\nExplore it today — and as always, we'd love your feedback.\n\nThe Team at [Company]`,
  },
};

// ─── Keyword extractor ────────────────────────────────────────────────────────
function extractKeyword(prompt) {
  const words = prompt.split(" ");
  // Find meaningful nouns (skip common words)
  const skip = new Set(["a","an","the","for","with","to","and","or","of","in","on","at","about","write","email","cold","follow","up","send","draft"]);
  const keyword = words.find(w => w.length > 3 && !skip.has(w.toLowerCase()));
  return keyword ? keyword.charAt(0).toUpperCase() + keyword.slice(1) : "your product";
}

// ─── Email type detector ──────────────────────────────────────────────────────
function detectType(prompt) {
  const p = prompt.toLowerCase();
  if (p.includes("apolog") || p.includes("sorry"))             return "apology";
  if (p.includes("follow") || p.includes("follow-up"))         return "follow up";
  if (p.includes("thank"))                                      return "thank you";
  if (p.includes("remind"))                                     return "reminder";
  if (p.includes("meeting") || p.includes("call") || p.includes("schedule")) return "meeting request";
  if (p.includes("market") || p.includes("campaign") || p.includes("announce")) return "marketing";
  if (p.includes("cold") || p.includes("outreach"))            return "cold outreach";
  return "sales";
}

// ─── Generate using Claude API ────────────────────────────────────────────────
async function generateWithAI(prompt, tone, recipient) {
  const sys = `You are an expert cold email copywriter. Generate a single high-converting email.
Respond ONLY with a valid JSON object — no markdown, no extra text — in this shape:
{"subject":"...","body":"..."}
Rules: Subject under 60 chars. Body 3-4 short paragraphs under 200 words. Tone: ${tone}. Recipient: ${recipient}.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: sys,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error("API error");
  const data = await res.json();
  const raw  = data.content?.find(b => b.type === "text")?.text || "{}";
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}

// ─── Generate using local templates ──────────────────────────────────────────
function generateWithTemplate(prompt, tone, recipient) {
  const type     = detectType(prompt);
  const keyword  = extractKeyword(prompt);
  const template = TEMPLATES[type] || TEMPLATES["sales"];
  const ctx      = { keyword, recipient, company: "your company" };

  return {
    subject: template.subject(ctx),
    body:    template.body(ctx),
    _source: "template",
    _type:   type,
  };
}

// ─── Main exported function ───────────────────────────────────────────────────
/**
 * generateEmail(prompt, tone, recipient)
 * Tries real AI first, falls back to template on error.
 * Returns: { subject, body }
 */
export async function generateEmail(prompt, tone = "Professional", recipient = "Client") {
  // Simulate minimum loading time for UX
  const minDelay = new Promise(r => setTimeout(r, 800));

  try {
    const [result] = await Promise.all([
      generateWithAI(prompt, tone, recipient),
      minDelay,
    ]);
    return result;
  } catch {
    // Fallback: template-based generation
    await minDelay;
    return generateWithTemplate(prompt, tone, recipient);
  }
}

// ─── Bulk CSV generation (dummy) ──────────────────────────────────────────────
/**
 * generateBulkEmails(rows, tone)
 * rows: array of objects from CSV (must have name/email fields)
 * Returns: array of { row, email }
 */
export async function generateBulkEmails(rows, tone = "Professional") {
  const results = [];
  for (const row of rows) {
    const recipient = row.name || row.Name || "there";
    const prompt    = `Write a personalized outreach email to ${recipient} at ${row.company || row.Company || "their company"}`;
    const email     = generateWithTemplate(prompt, tone, recipient);
    results.push({ row, email });
  }
  return results;
}
