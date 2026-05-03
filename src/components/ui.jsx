import { useState } from "react";

// ─── GlassCard ─────────────────────────────────────────────────────────────────
// A frosted-glass panel used throughout the UI.
export function GlassCard({ children, style = {} }) {
  return (
    <div
      style={{
        background:           "var(--glass)",
        backdropFilter:       "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border:               "1px solid var(--glassBdr)",
        borderRadius:         20,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── GlowBtn ──────────────────────────────────────────────────────────────────
// Reusable animated button with glow on hover.
// Props:
//   secondary → ghost/outline variant
//   full      → 100% width
//   sm        → smaller padding/font
//   style     → additional inline styles
export function GlowBtn({ children, onClick, full, secondary, sm, style: ext = {} }) {
  const [hov, setHov] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:         "inline-flex",
        alignItems:      "center",
        justifyContent:  "center",
        gap:             8,
        width:           full ? "100%" : undefined,
        padding:         sm ? "8px 18px" : "12px 28px",
        borderRadius:    12,
        fontSize:        sm ? 13 : 14,
        fontWeight:      700,
        fontFamily:      "'Syne', sans-serif",
        cursor:          "pointer",
        border:          secondary ? "1px solid var(--glassBdr)" : "none",
        background:      secondary ? "transparent" : "var(--btnBg)",
        color:           secondary ? "var(--text2)" : "var(--btnText)",
        boxShadow:       hov
          ? secondary ? "0 0 16px var(--accentGlow2)" : "var(--btnGlow)"
          : "none",
        transform:       hov ? "translateY(-2px)" : "none",
        transition:      "all 0.25s ease",
        ...ext,
      }}
    >
      {children}
    </button>
  );
}

// ─── SectionHead ──────────────────────────────────────────────────────────────
// Standard section header with eyebrow text, heading, and optional subtext.
// Animates in when scrolled into view (pass ref + inView from useInView).
export function SectionHead({ eyebrow, title, sub, inView, refProp }) {
  return (
    <div
      ref={refProp}
      style={{
        textAlign:      "center",
        display:        "flex",
        flexDirection:  "column",
        alignItems:     "center",
        gap:            14,
        marginBottom:   56,
        opacity:        inView ? 1 : 0,
        transform:      inView ? "translateY(0)" : "translateY(20px)",
        transition:     "opacity 0.6s, transform 0.6s",
      }}
    >
      <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)" }}>
        {eyebrow}
      </p>
      <h2
        style={{
          fontSize:    "clamp(1.8rem,3.5vw,2.6rem)",
          fontWeight:  900,
          fontFamily:  "'Syne',sans-serif",
          color:       "var(--text)",
          lineHeight:  1.15,
        }}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {sub && (
        <p style={{ fontSize: 14, color: "var(--text2)", maxWidth: 440, lineHeight: 1.75 }}>
          {sub}
        </p>
      )}
    </div>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
// A simple CSS spinning indicator.
export function Spinner() {
  return (
    <span
      style={{
        width:           16,
        height:          16,
        border:          "2px solid var(--btnText)",
        borderTopColor:  "transparent",
        borderRadius:    "50%",
        display:         "inline-block",
        animation:       "spin 0.8s linear infinite",
      }}
    />
  );
}
