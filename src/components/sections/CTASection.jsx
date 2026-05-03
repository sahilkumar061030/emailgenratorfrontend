import { GlassCard, GlowBtn } from "../ui";

// ─── CTASection ───────────────────────────────────────────────────────────────
// Full-width CTA banner with gradient glow background.
export default function CTASection({ onGenerate }) {
  return (
    <section style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <GlassCard
          style={{
            padding:  "64px 48px",
            textAlign:"center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Ambient glows inside card */}
          <div style={{ position: "absolute", inset: 0, borderRadius: 20, overflow: "hidden", pointerEvents: "none" }}>
            <div
              style={{
                position:     "absolute",
                top:          "-40%",
                left:         "-10%",
                width:        300,
                height:       300,
                borderRadius: "50%",
                background:   "radial-gradient(circle,var(--accentGlow) 0%,transparent 65%)",
                filter:       "blur(40px)",
                opacity:      0.6,
              }}
            />
            <div
              style={{
                position:     "absolute",
                bottom:       "-40%",
                right:        "-10%",
                width:        280,
                height:       280,
                borderRadius: "50%",
                background:   "radial-gradient(circle,var(--accentGlow2) 0%,transparent 65%)",
                filter:       "blur(40px)",
                opacity:      0.4,
              }}
            />
          </div>

          {/* Content */}
          <div
            style={{
              position:      "relative",
              zIndex:        1,
              display:       "flex",
              flexDirection: "column",
              alignItems:    "center",
              gap:           20,
            }}
          >
            {/* Eyebrow */}
            <div
              style={{
                display:    "inline-flex",
                alignItems: "center",
                gap:        8,
                padding:    "6px 14px",
                borderRadius: 20,
                background: "var(--accentBg)",
                border:     "1px solid var(--accentGlow)",
                color:      "var(--accent)",
                fontSize:   12,
                fontWeight: 700,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "blink 2s infinite" }} />
              Free forever plan available
            </div>

            {/* Heading */}
            <h2
              style={{
                fontSize:   "clamp(1.8rem,3.5vw,2.8rem)",
                fontWeight: 900,
                fontFamily: "'Syne',sans-serif",
                color:      "var(--text)",
                lineHeight: 1.15,
              }}
            >
              Start writing better emails<br />
              <span className="shimmer-hd">today. It's free.</span>
            </h2>

            {/* Sub-text */}
            <p style={{ fontSize: 14, color: "var(--text2)", maxWidth: 380, lineHeight: 1.75 }}>
              Join 10,000+ professionals who've supercharged their outreach with AI. No credit card required.
            </p>

            {/* Button */}
            <GlowBtn onClick={onGenerate} style={{ fontSize: 15, padding: "15px 36px" }}>
              Get Started Now — Free →
            </GlowBtn>

            <p style={{ fontSize: 12, color: "var(--text3)" }}>
              No credit card · Cancel anytime
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
