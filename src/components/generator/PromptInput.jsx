import { EXAMPLES, TONES, RECIPIENTS } from "../../data";

// ─── PromptInput ──────────────────────────────────────────────────────────────
// Textarea + example pills + tone/recipient selectors.
// Props:
//   prompt, setPrompt
//   tone,   setTone
//   recip,  setRecip
//   err     → error message string
//   dark    → boolean for bg colors
export default function PromptInput({ prompt, setPrompt, tone, setTone, recip, setRecip, err, dark }) {
  const selStyle = {
    width:               "100%",
    padding:             "10px 32px 10px 12px",
    borderRadius:        12,
    background:          dark ? "var(--bg3)" : "#f8faff",
    border:              "1.5px solid var(--border)",
    color:               "var(--text)",
    fontSize:            13,
    fontFamily:          "'DM Sans',sans-serif",
    cursor:              "pointer",
    outline:             "none",
    appearance:          "none",
    backgroundImage:     `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238892b0' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
    backgroundRepeat:    "no-repeat",
    backgroundPosition:  "right 12px center",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* ── Prompt textarea ── */}
      <div>
        <label style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text2)", display: "block", marginBottom: 8 }}>
          Your Prompt
        </label>

        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="e.g. Write a cold outreach email for a SaaS project management tool targeting startup CTOs..."
          rows={4}
          style={{
            width:       "100%",
            resize:      "vertical",
            background:  dark ? "var(--bg3)" : "#f8faff",
            border:      `1.5px solid ${err ? "#ef4444" : "var(--border)"}`,
            borderRadius: 14,
            padding:     "12px 14px",
            color:       "var(--text)",
            fontSize:    14,
            lineHeight:  1.6,
            fontFamily:  "'DM Sans',sans-serif",
            outline:     "none",
            transition:  "border-color 0.2s, box-shadow 0.2s",
            boxSizing:   "border-box",
          }}
          onFocus={e => {
            e.target.style.borderColor = "var(--accent)";
            e.target.style.boxShadow   = "0 0 0 3px var(--accentBg)";
          }}
          onBlur={e => {
            e.target.style.borderColor = err ? "#ef4444" : "var(--border)";
            e.target.style.boxShadow   = "none";
          }}
        />

        {err && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 4 }}>{err}</p>}

        {/* Example pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
          <p style={{ fontSize: 11, color: "var(--text3)", width: "100%", marginBottom: 2 }}>Try an example:</p>
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              onClick={() => setPrompt(ex)}
              style={{
                fontSize:     11,
                padding:      "4px 10px",
                borderRadius: 20,
                background:   "var(--accentBg)",
                color:        "var(--accent)",
                border:       "1px solid var(--border)",
                cursor:       "pointer",
                fontFamily:   "'DM Sans',sans-serif",
                transition:   "all 0.2s",
                maxWidth:     "100%",
              }}
            >
              {ex.length > 48 ? ex.slice(0, 48) + "…" : ex}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tone + Recipient selectors ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { label: "Tone",      value: tone,  opts: TONES,      set: setTone  },
          { label: "Recipient", value: recip, opts: RECIPIENTS, set: setRecip },
        ].map(sel => (
          <div key={sel.label}>
            <label style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text2)", display: "block", marginBottom: 8 }}>
              {sel.label}
            </label>
            <select value={sel.value} onChange={e => sel.set(e.target.value)} style={selStyle}>
              {sel.opts.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
