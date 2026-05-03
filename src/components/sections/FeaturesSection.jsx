import { useState } from "react";
import { GlassCard, SectionHead } from "../ui";
import { useInView } from "../../hooks/useScroll";
import { FEATURES } from "../../data";

// ─── FeatureCard ──────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, delay }) {
  const [ref, inView] = useInView();
  const [hov, setHov] = useState(false);

  return (
    <GlassCard
      style={{
        padding:      24,
        opacity:      inView ? 1 : 0,
        transform:    inView ? "translateY(0)" : "translateY(28px)",
        transition:   `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms, box-shadow 0.3s, border-color 0.3s`,
        boxShadow:    hov ? "var(--shadow)" : "none",
        borderColor:  hov ? "var(--accent)" : "var(--glassBdr)",
      }}
    >
      <div
        ref={ref}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {/* Icon */}
        <div
          style={{
            width:        40,
            height:       40,
            borderRadius: 12,
            background:   "var(--accentBg)",
            display:      "flex",
            alignItems:   "center",
            justifyContent: "center",
            color:        "var(--accent)",
            fontSize:     17,
            marginBottom: 16,
            transform:    hov ? "scale(1.12)" : "scale(1)",
            transition:   "transform 0.3s",
            boxShadow:    hov ? "0 0 16px var(--accentGlow)" : "none",
          }}
        >
          {icon}
        </div>

        <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, color: "var(--text)", marginBottom: 8, fontSize: 15 }}>
          {title}
        </p>
        <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.7 }}>
          {desc}
        </p>
      </div>
    </GlassCard>
  );
}

// ─── FeaturesSection ──────────────────────────────────────────────────────────
export default function FeaturesSection() {
  const [ref, inView] = useInView();

  return (
    <section id="features" style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHead
          refProp={ref}
          inView={inView}
          eyebrow="Features"
          title={`Everything you need to write<br /><span class="accent-grad">better emails, faster.</span>`}
          sub="From first draft to final send — AI handles the heavy lifting so you focus on relationships."
        />

        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap:                 18,
          }}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
