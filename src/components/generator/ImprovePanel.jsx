import { useState } from "react";
import { GlowBtn } from "../ui";

const IMPROVEMENTS = [
  { label: "Make shorter",   instruction: "Make this email more concise — cut by 30%." },
  { label: "More persuasive",instruction: "Make this email more persuasive and urgent." },
  { label: "Friendlier",    instruction: "Rewrite with a warmer, more casual and friendly tone." },
  { label: "More formal",   instruction: "Rewrite in a very formal, professional corporate tone." },
  { label: "Add urgency",   instruction: "Add a clear sense of urgency and time sensitivity." },
  { label: "Stronger CTA",  instruction: "Improve the call-to-action to be more compelling and specific." },
];

// ─── ImprovePanel ─────────────────────────────────────────────────────────────
// One-click improvement suggestions for the generated email.
// Props:
//   onImprove → async (instruction: string) => void
export default function ImprovePanel({ onImprove }) {
  const [active, setActive] = useState(null);

  const handleClick = async (imp, i) => {
    setActive(i);
    await onImprove(imp.instruction);
    setActive(null);
  };

  return (
    <div>
      <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text2)", marginBottom: 10 }}>
        Quick Improvements
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {IMPROVEMENTS.map((imp, i) => (
          <button
            key={imp.label}
            onClick={() => handleClick(imp, i)}
            disabled={active !== null}
            style={{
              fontSize:     12,
              padding:      "6px 14px",
              borderRadius: 20,
              fontWeight:   700,
              fontFamily:   "'DM Sans',sans-serif",
              cursor:       active !== null ? "not-allowed" : "pointer",
              transition:   "all 0.2s",
              background:   active === i ? "var(--btnBg)" : "var(--accentBg)",
              color:        active === i ? "var(--btnText)" : "var(--accent)",
              border:       "1px solid var(--border)",
              opacity:      active !== null && active !== i ? 0.5 : 1,
            }}
          >
            {active === i ? "…" : imp.label}
          </button>
        ))}
      </div>
    </div>
  );
}
