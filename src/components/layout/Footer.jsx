import { FOOTER_COLS } from "../../data";

// ─── Footer ───────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer
      style={{
        position:    "relative",
        zIndex:      1,
        padding:     "48px 24px 32px",
        borderTop:   "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>

        {/* ── Columns ── */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            gap:                 40,
            marginBottom:        40,
          }}
        >
          {/* Brand column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width:        30,
                  height:       30,
                  borderRadius: 9,
                  background:   "var(--btnBg)",
                  display:      "flex",
                  alignItems:   "center",
                  justifyContent: "center",
                  fontSize:     13,
                  fontWeight:   900,
                  color:        "var(--btnText)",
                  boxShadow:    "0 0 10px var(--accentGlow)",
                }}
              >
                M
              </div>
              <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "var(--text)" }}>
                Moxsend
              </span>
            </div>

            <p style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.75 }}>
              AI-powered cold email generation for modern sales and marketing teams.
            </p>

            {/* Social icons */}
            <div style={{ display: "flex", gap: 8 }}>
              {["𝕏", "in", "gh"].map(s => (
                <button
                  key={s}
                  style={{
                    width:        32,
                    height:       32,
                    borderRadius: 9,
                    background:   "var(--bg3)",
                    border:       "1px solid var(--border)",
                    color:        "var(--text2)",
                    cursor:       "pointer",
                    fontSize:     12,
                    fontWeight:   800,
                    transition:   "all 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.color       = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.color       = "var(--text2)";
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map(col => (
            <div key={col.heading}>
              <p
                style={{
                  fontSize:      11,
                  fontWeight:    800,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color:         "var(--text)",
                  marginBottom:  16,
                }}
              >
                {col.heading}
              </p>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map(l => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{ fontSize: 13, color: "var(--text2)", textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.target.style.color = "var(--text)")}
                      onMouseLeave={e => (e.target.style.color = "var(--text2)")}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            paddingTop:     24,
            borderTop:      "1px solid var(--border)",
            display:        "flex",
            flexWrap:       "wrap",
            alignItems:     "center",
            justifyContent: "space-between",
            gap:            12,
          }}
        >
          <p style={{ fontSize: 12, color: "var(--text3)" }}>
            © 2025 Moxsend. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: "var(--text3)" }}>
            Built with ✦ AI
          </p>
        </div>
      </div>
    </footer>
  );
}
