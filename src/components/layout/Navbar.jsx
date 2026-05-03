import { useState } from "react";
import { NAV_LINKS } from "../../data";
import { GlowBtn } from "../ui";
import ThemeToggle from "./ThemeToggle";
import { useScrolled } from "../../hooks/useScroll";

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Fixed top navigation bar with scroll-aware glass background.
// Props:
//   dark       → boolean
//   onToggle   → flip theme
//   onGenerate → open email generator
export default function Navbar({ dark, onToggle, onGenerate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const t = dark;  // shorthand — we use CSS vars for colors

  return (
    <nav
      style={{
        position:            "fixed",
        top:                 0,
        left:                0,
        right:               0,
        zIndex:              100,
        transition:          "all 0.3s",
        background:          scrolled ? "var(--glass)" : "transparent",
        backdropFilter:      scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter:scrolled ? "blur(20px)" : "none",
        borderBottom:        scrolled ? "1px solid var(--glassBdr)" : "none",
      }}
    >
      {/* ── Main bar ── */}
      <div
        style={{
          maxWidth:       1120,
          margin:         "0 auto",
          padding:        "0 24px",
          height:         64,
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div
            style={{
              width:      32,
              height:     32,
              borderRadius: 10,
              background: "var(--btnBg)",
              display:    "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize:   14,
              fontWeight: 900,
              color:      "var(--btnText)",
              boxShadow:  "0 0 14px var(--accentGlow)",
              fontFamily: "'Syne',sans-serif",
            }}
          >
            M
          </div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 16, color: "var(--text)" }}>
            Moxsend
          </span>
          <span
            style={{
              fontSize:   10,
              padding:    "2px 8px",
              borderRadius: 20,
              background: "var(--accentBg)",
              color:      "var(--accent)",
              fontWeight: 800,
              border:     "1px solid var(--glassBdr)",
            }}
          >
            beta
          </span>
        </a>

        {/* Desktop nav links */}
        <div
          className="nav-desktop"
          style={{ display: "flex", gap: 28 }}
        >
          {NAV_LINKS.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              style={{ fontSize: 13, fontWeight: 500, color: "var(--text2)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.target.style.color = "var(--text)")}
              onMouseLeave={e => (e.target.style.color = "var(--text2)")}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ThemeToggle dark={dark} onToggle={onToggle} />

          <a
            className="nav-login"
            href="#"
            style={{
              fontSize:     13,
              fontWeight:   600,
              color:        "var(--text2)",
              textDecoration: "none",
              padding:      "7px 16px",
              border:       "1px solid var(--border)",
              borderRadius: 10,
              transition:   "all 0.2s",
            }}
          >
            Log in
          </a>

          <GlowBtn sm onClick={onGenerate}>Get Started</GlowBtn>

          {/* Hamburger (mobile only) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              width:        36,
              height:       36,
              borderRadius: 10,
              border:       "1px solid var(--border)",
              background:   "var(--bg3)",
              color:        "var(--text2)",
              cursor:       "pointer",
              fontSize:     15,
              display:      "none",
              alignItems:   "center",
              justifyContent: "center",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div
          style={{
            background:          "var(--glass)",
            backdropFilter:      "blur(20px)",
            borderBottom:        "1px solid var(--glassBdr)",
            padding:             "16px 24px",
            display:             "flex",
            flexDirection:       "column",
            gap:                 12,
          }}
        >
          {NAV_LINKS.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize:   14,
                fontWeight: 600,
                color:      "var(--text2)",
                textDecoration: "none",
                padding:    "10px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l}
            </a>
          ))}
          <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
            <button
              style={{
                flex:         1,
                padding:      "10px 0",
                borderRadius: 10,
                border:       "1px solid var(--border)",
                background:   "transparent",
                color:        "var(--text2)",
                fontWeight:   700,
                cursor:       "pointer",
              }}
            >
              Log in
            </button>
            <GlowBtn full onClick={() => { onGenerate(); setMenuOpen(false); }}>
              Get Started
            </GlowBtn>
          </div>
        </div>
      )}
    </nav>
  );
}
