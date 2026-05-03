import { GlassCard, GlowBtn } from "../ui";
import { useInView } from "../../hooks/useScroll";

// ─── DashMockup ───────────────────────────────────────────────────────────────
// Decorative product screenshot mockup shown in the Hero.
function DashMockup() {
  return (
    <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
      {/* Glow halo */}
      <div
        style={{
          position:      "absolute",
          inset:         0,
          borderRadius:  24,
          boxShadow:     "0 0 60px var(--accentGlow),0 0 120px var(--accentGlow2)",
          pointerEvents: "none",
        }}
      />

      <GlassCard style={{ padding: 20, position: "relative", zIndex: 1 }}>
        {/* Browser chrome */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map(c => (
            <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, opacity: 0.85 }} />
          ))}
          <div
            style={{
              flex:        1,
              marginLeft:  8,
              height:      22,
              borderRadius: 8,
              background:  "var(--bg3)",
              display:     "flex",
              alignItems:  "center",
              padding:     "0 12px",
            }}
          >
            <span style={{ fontSize: 11, color: "var(--text3)" }}>app.moxsend.ai/generate</span>
          </div>
        </div>

        {/* Prompt box */}
        <div
          style={{
            background:   "var(--bg3)",
            border:       "1px solid var(--border)",
            borderRadius: 14,
            padding:      "14px 16px",
            marginBottom: 14,
          }}
        >
          <p style={{ fontSize: 11, color: "var(--text3)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Prompt</p>
          <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}>
            Write a cold email for a SaaS project tool targeting startup CTOs…
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12 }}>
            <div style={{ display: "flex", gap: 6 }}>
              {["Professional", "Concise"].map(tag => (
                <span key={tag} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: "var(--accentBg)", color: "var(--accent)", fontWeight: 700 }}>{tag}</span>
              ))}
            </div>
            <span
              style={{
                fontSize:   12,
                padding:    "5px 14px",
                borderRadius: 8,
                background: "var(--btnBg)",
                color:      "var(--btnText)",
                fontWeight: 800,
                fontFamily: "'Syne',sans-serif",
                boxShadow:  "0 0 12px var(--accentGlow)",
              }}
            >
              Generate ✦
            </span>
          </div>
        </div>

        {/* Variant tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {["Variant 1", "Variant 2", "Variant 3"].map((tab, i) => (
            <span
              key={tab}
              style={{
                fontSize:   12,
                padding:    "5px 12px",
                borderRadius: 8,
                fontWeight: 700,
                background: i === 0 ? "var(--btnBg)" : "var(--bg3)",
                color:      i === 0 ? "var(--btnText)" : "var(--text2)",
                border:     i !== 0 ? "1px solid var(--border)" : "none",
                boxShadow:  i === 0 ? "0 0 10px var(--accentGlow)" : "none",
              }}
            >
              {tab}
            </span>
          ))}
        </div>

        {/* Email preview skeleton */}
        <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 14, padding: "14px 16px" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 700 }}>Subject:</span>
            <div style={{ flex: 1, height: 10, borderRadius: 6, background: "var(--accentBg)", border: "1px solid var(--border)" }} />
          </div>
          {[90, 100, 75, 88, 55].map((w, i) => (
            <div
              key={i}
              style={{
                height:       9,
                borderRadius: 5,
                background:   "var(--border)",
                width:        `${w}%`,
                marginBottom: 7,
                opacity:      0.45 + i * 0.08,
              }}
            />
          ))}
          <div style={{ display: "flex", gap: 8, marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
            <span style={{ fontSize: 12, padding: "5px 12px", borderRadius: 8, background: "var(--accentBg)", color: "var(--accent)", fontWeight: 700 }}>⤓ Copy</span>
            <span style={{ fontSize: 12, padding: "5px 12px", borderRadius: 8, background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border)", fontWeight: 700 }}>✦ Improve</span>
          </div>
        </div>
      </GlassCard>

      {/* Floating badges */}
      <div style={{ position: "absolute", bottom: -14, right: -14, zIndex: 10 }}>
        <GlassCard style={{ padding: "6px 14px", display: "flex", alignItems: "center", gap: 8, borderRadius: 12 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", animation: "blink 2s infinite" }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>+40% reply rate</span>
        </GlassCard>
      </div>
      <div style={{ position: "absolute", top: -14, left: -14, zIndex: 10 }}>
        <GlassCard style={{ padding: "6px 14px", display: "flex", alignItems: "center", gap: 8, borderRadius: 12 }}>
          <span style={{ fontSize: 14 }}>⚡</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>~2s generation</span>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── HeroSection ──────────────────────────────────────────────────────────────
// Full-viewport hero with headline, CTA buttons, social proof, and mockup.
export default function HeroSection({ onGenerate }) {
  const [heroRef, heroInView] = useInView(0.05);

  return (
    <section
      id="home"
      ref={heroRef}
      style={{
        position:  "relative",
        zIndex:    1,
        minHeight: "100vh",
        display:   "flex",
        alignItems:"center",
        padding:   "96px 24px 80px",
      }}
    >
      <div
        style={{
          maxWidth:            1120,
          margin:              "0 auto",
          width:               "100%",
          display:             "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap:                 64,
          alignItems:          "center",
        }}
      >
        {/* ── Left: copy ── */}
        <div
          style={{
            display:       "flex",
            flexDirection: "column",
            gap:           24,
            opacity:       heroInView ? 1 : 0,
            transform:     heroInView ? "translateX(0)" : "translateX(-32px)",
            transition:    "opacity 0.8s 0.1s, transform 0.8s 0.1s",
          }}
        >
          {/* Eyebrow pill */}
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
              width:      "fit-content",
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", animation: "blink 2s infinite" }} />
            AI-Powered Email Generation
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize:      "clamp(2.4rem,5vw,4rem)",
              fontWeight:    900,
              fontFamily:    "'Syne',sans-serif",
              color:         "var(--text)",
              lineHeight:    1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Generate emails that<br />
            <span className="shimmer-hd">actually convert.</span>
          </h1>

          {/* Sub-headline */}
          <p style={{ fontSize: 15, color: "var(--text2)", lineHeight: 1.75, maxWidth: 420 }}>
            Describe your product and audience. Get 3 battle-tested email variants with subject lines — in under 2 seconds. No writer's block. No wasted hours.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <GlowBtn onClick={onGenerate} style={{ fontSize: 15, padding: "14px 32px" }}>
              Start Free Trial →
            </GlowBtn>
            <GlowBtn secondary style={{ fontSize: 14, padding: "13px 24px" }}>
              ▶ Watch Demo
            </GlowBtn>
          </div>

          {/* Social proof */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex" }}>
              {["#00f5ff", "#8b5cf6", "#22d3ee", "#f472b6"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width:        32,
                    height:       32,
                    borderRadius: "50%",
                    background:   c,
                    border:       "2px solid var(--bg)",
                    color:        "#050810",
                    fontSize:     11,
                    fontWeight:   800,
                    display:      "flex",
                    alignItems:   "center",
                    justifyContent: "center",
                    marginLeft:   i > 0 ? -10 : 0,
                    boxShadow:    `0 0 8px ${c}60`,
                  }}
                >
                  {["S", "M", "A", "J"][i]}
                </div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>Loved by 10,000+ marketers</p>
              <div style={{ display: "flex", gap: 2, marginTop: 2 }}>
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} style={{ color: "#f59e0b", fontSize: 12 }}>{s}</span>
                ))}
                <span style={{ color: "var(--text2)", fontSize: 12, marginLeft: 4 }}>4.9/5</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: mockup ── */}
        <div
          className="float-anim"
          style={{
            opacity:    heroInView ? 1 : 0,
            transform:  heroInView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s 0.35s, transform 0.8s 0.35s",
          }}
        >
          <DashMockup />
        </div>
      </div>
    </section>
  );
}
