import { useState } from "react";
import { GlowBtn, Spinner } from "../ui";
import FullscreenOutput from "./FullscreenOutput";

// ─── Reading time calculator ──────────────────────────────────────────────────
function readingTime(text) {
  const words = text.trim().split(/\s+/).length;
  const mins  = Math.ceil(words / 200);
  return mins < 1 ? "< 1 min" : `${mins} min read`;
}

// ─── ToneBadge ────────────────────────────────────────────────────────────────
function ToneBadge({ tone }) {
  const colors = {
    Professional: ["#00f5ff", "rgba(0,245,255,0.12)"],
    Casual:       ["#f472b6", "rgba(244,114,182,0.12)"],
    Friendly:     ["#22c55e", "rgba(34,197,94,0.12)"],
    Formal:       ["#8b5cf6", "rgba(139,92,246,0.12)"],
    Persuasive:   ["#f59e0b", "rgba(245,158,11,0.12)"],
  };
  const [fg, bg] = colors[tone] || ["var(--accent)", "var(--accentBg)"];
  return (
    <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: bg, color: fg, fontWeight: 700, border: `1px solid ${fg}40` }}>
      {tone}
    </span>
  );
}

// ─── OutputCard ───────────────────────────────────────────────────────────────
// Premium result card with all meta, actions, and fullscreen expand.
// Props:
//   result   → { subject, body }
//   tone     → string
//   dark     → boolean
//   onRegen  → () => Promise — regenerate the email
export default function OutputCard({ result, tone, dark, onRegen }) {
  const [copied,   setCopied]   = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  if (!result) return null;

  const wordCount = result.body.trim().split(/\s+/).length;
  const readTime  = readingTime(result.body);

  const copy = () => {
    navigator.clipboard.writeText(`Subject: ${result.subject}\n\n${result.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = () => {
    const a  = document.createElement("a");
    a.href   = URL.createObjectURL(
      new Blob([`Subject: ${result.subject}\n\n${result.body}`], { type: "text/plain" })
    );
    a.download = "email.txt";
    a.click();
  };

  return (
    <>
      <div
        style={{
          background:   dark ? "var(--bg3)" : "#f0f4ff",
          border:       "1px solid var(--accent)",
          borderRadius: 16,
          overflow:     "hidden",
          boxShadow:    "0 0 28px var(--accentGlow)",
          animation:    "fadeUp 0.5s ease forwards",
        }}
      >
        {/* ── Subject + meta row ── */}
        <div
          style={{
            padding:      "12px 16px",
            borderBottom: "1px solid var(--border)",
            display:      "flex",
            alignItems:   "flex-start",
            gap:          10,
            flexWrap:     "wrap",
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text3)", flexShrink: 0, paddingTop: 2 }}>
            Subject
          </span>
          <span style={{ fontSize: 14, fontWeight: 700, color: "var(--accent)", fontFamily: "'Syne',sans-serif", lineHeight: 1.4, flex: 1 }}>
            {result.subject}
          </span>
        </div>

        {/* ── Badges row ── */}
        <div
          style={{
            padding:      "10px 16px",
            borderBottom: "1px solid var(--border)",
            display:      "flex",
            alignItems:   "center",
            gap:          8,
            flexWrap:     "wrap",
          }}
        >
          <ToneBadge tone={tone} />
          <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600 }}>
            {wordCount} words
          </span>
          <span style={{ fontSize: 11, color: "var(--text3)" }}>·</span>
          <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600 }}>
            {readTime}
          </span>
        </div>

        {/* ── Email body ── */}
        <div
          style={{
            padding:    16,
            whiteSpace: "pre-wrap",
            fontSize:   14,
            color:      "var(--text2)",
            lineHeight: 1.85,
            maxHeight:  280,
            overflowY:  "auto",
            scrollbarWidth: "thin",
          }}
        >
          {result.body}
        </div>

        {/* ── Actions ── */}
        <div
          style={{
            padding:    "12px 16px",
            borderTop:  "1px solid var(--border)",
            display:    "flex",
            flexWrap:   "wrap",
            gap:        8,
            alignItems: "center",
          }}
        >
          <GlowBtn sm onClick={copy}>
            {copied ? "✓ Copied!" : "⤓ Copy"}
          </GlowBtn>
          <GlowBtn sm secondary onClick={onRegen}>↺ Regenerate</GlowBtn>
          <GlowBtn sm secondary onClick={download}>⬇ Download</GlowBtn>

          {/* Expand fullscreen */}
          <button
            onClick={() => setFullscreen(true)}
            title="Expand fullscreen"
            style={{
              marginLeft:   "auto",
              padding:      "6px 12px",
              borderRadius: 8,
              fontSize:     12,
              fontWeight:   700,
              border:       "1px solid var(--border)",
              background:   "var(--bg3)",
              color:        "var(--text2)",
              cursor:       "pointer",
              transition:   "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text2)"; }}
          >
            ⛶ Expand
          </button>
        </div>
      </div>

      {/* Fullscreen overlay */}
      {fullscreen && (
        <FullscreenOutput
          result={result}
          dark={dark}
          onClose={() => setFullscreen(false)}
          onRegen={async () => { await onRegen(); setFullscreen(false); }}
        />
      )}
    </>
  );
}
