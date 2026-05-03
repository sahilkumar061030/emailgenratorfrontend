// ─── VariationTabs ────────────────────────────────────────────────────────────
// Tab switcher for email variants (Variant 1, 2, 3).
// Props:
//   count      → number of variants (usually 1–3)
//   active     → currently selected index
//   onChange   → (index) => void
export default function VariationTabs({ count = 3, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          style={{
            fontSize:     12,
            padding:      "6px 14px",
            borderRadius: 8,
            fontWeight:   700,
            fontFamily:   "'Syne',sans-serif",
            cursor:       "pointer",
            transition:   "all 0.2s",
            border:       active === i ? "none" : "1px solid var(--border)",
            background:   active === i ? "var(--btnBg)" : "var(--bg3)",
            color:        active === i ? "var(--btnText)" : "var(--text2)",
            boxShadow:    active === i ? "0 0 10px var(--accentGlow)" : "none",
          }}
        >
          Variant {i + 1}
        </button>
      ))}
    </div>
  );
}
