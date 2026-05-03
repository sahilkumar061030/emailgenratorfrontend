import { useState } from "react";
import { GlowBtn, Spinner } from "../ui";

// ─── FullscreenOutput ─────────────────────────────────────────────────────────
// Fullscreen modal editor — opens when user clicks Expand on OutputCard.
// Props:
//   result   → { subject, body }
//   dark     → boolean
//   onClose  → close callback
//   onRegen  → regenerate callback
export default function FullscreenOutput({ result, dark, onClose, onRegen }) {
  const [copied, setCopied] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const panelBg = dark ? "#080d1a" : "#ffffff";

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

  const handleRegen = async () => {
    setRegenLoading(true);
    await onRegen();
    setRegenLoading(false);
  };

  return (
    <div
      style={{
        position:   "fixed",
        inset:      0,
        zIndex:     2000,
        display:    "flex",
        alignItems: "center",
        justifyContent: "center",
        padding:    16,
        animation:  "modalBgIn 0.3s ease forwards",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position:   "absolute",
          inset:      0,
          background: dark ? "rgba(5,8,16,0.95)" : "rgba(15,23,42,0.70)",
          backdropFilter: "blur(8px)",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position:   "relative",
          zIndex:     1,
          width:      "100%",
          maxWidth:   760,
          maxHeight:  "92vh",
          display:    "flex",
          flexDirection: "column",
          background: panelBg,
          border:     "1px solid var(--glassBdr)",
          borderRadius: 24,
          boxShadow:  dark
            ? "0 0 80px rgba(0,245,255,0.15),0 0 160px rgba(139,92,246,0.10)"
            : "0 32px 100px rgba(79,70,229,0.20)",
          animation:  "modalIn 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards",
          overflow:   "hidden",
        }}
      >
        {/* ── Header ── */}
        <div
          style={{
            padding:        "18px 24px",
            borderBottom:   "1px solid var(--border)",
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            flexShrink:     0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width:        32,
                height:       32,
                borderRadius: 10,
                background:   "var(--btnBg)",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                fontSize:     14,
                color:        "var(--btnText)",
                boxShadow:    "0 0 12px var(--accentGlow)",
              }}
            >
              ✦
            </div>
            <div>
              <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 15, color: "var(--text)" }}>
                Email Preview
              </p>
              <p style={{ fontSize: 11, color: "var(--text3)", marginTop: 1 }}>
                Fullscreen mode — read, copy, or download
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              width:        32,
              height:       32,
              borderRadius: 10,
              border:       "1px solid var(--border)",
              background:   dark ? "var(--bg3)" : "#eef2ff",
              color:        "var(--text2)",
              cursor:       "pointer",
              fontSize:     14,
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Subject bar ── */}
        <div
          style={{
            padding:      "14px 24px",
            borderBottom: "1px solid var(--border)",
            display:      "flex",
            alignItems:   "center",
            gap:          12,
            flexShrink:   0,
            background:   dark ? "var(--bg3)" : "#f8faff",
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text3)", flexShrink: 0 }}>
            Subject
          </span>
          <span style={{ fontSize: 15, fontWeight: 700, color: "var(--accent)", fontFamily: "'Syne',sans-serif", lineHeight: 1.4 }}>
            {result.subject}
          </span>
        </div>

        {/* ── Scrollable body ── */}
        <div
          style={{
            flex:       1,
            overflowY:  "auto",
            padding:    24,
            whiteSpace: "pre-wrap",
            fontSize:   15,
            color:      "var(--text2)",
            lineHeight: 1.9,
            scrollbarWidth: "thin",
          }}
        >
          {result.body}
        </div>

        {/* ── Actions footer ── */}
        <div
          style={{
            padding:        "16px 24px",
            borderTop:      "1px solid var(--border)",
            display:        "flex",
            flexWrap:       "wrap",
            gap:            10,
            justifyContent: "flex-end",
            flexShrink:     0,
          }}
        >
          <GlowBtn sm secondary onClick={download}>⬇ Download .txt</GlowBtn>
          <GlowBtn sm secondary onClick={handleRegen} style={{ minWidth: 110 }}>
            {regenLoading ? <Spinner /> : "↺ Regenerate"}
          </GlowBtn>
          <GlowBtn sm onClick={copy}>
            {copied ? "✓ Copied!" : "⤓ Copy Email"}
          </GlowBtn>
        </div>
      </div>
    </div>
  );
}
