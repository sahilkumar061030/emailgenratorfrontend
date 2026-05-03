import { useState } from "react";
import { GlassCard, SectionHead } from "../ui";
import { useInView } from "../../hooks/useScroll";
import { TESTIMONIALS } from "../../data";

// ─── TestiCard ────────────────────────────────────────────────────────────────
function TestiCard({ name, role, av, col, quote, delay }) {
  const [ref, inView] = useInView();
  const [hov, setHov] = useState(false);

  return (
    <GlassCard
      style={{
        padding:   24,
        opacity:   inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition:`opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms, box-shadow 0.3s`,
        boxShadow: hov ? "var(--shadow)" : "none",
      }}
    >
      <div
        ref={ref}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
      >
        {/* Stars */}
        <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
          {"★★★★★".split("").map((s, i) => (
            <span key={i} style={{ color: "#f59e0b", fontSize: 13 }}>{s}</span>
          ))}
        </div>

        {/* Quote */}
        <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.75, fontStyle: "italic" }}>
          "{quote}"
        </p>

        {/* Author */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16 }}>
          <div
            style={{
              width:        36,
              height:       36,
              borderRadius: "50%",
              background:   col,
              color:        "#050810",
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
              fontSize:     11,
              fontWeight:   800,
              flexShrink:   0,
              boxShadow:    `0 0 12px ${col}60`,
            }}
          >
            {av}
          </div>
          <div>
            <p style={{ color: "var(--text)", fontWeight: 700, fontSize: 13, fontFamily: "'Syne',sans-serif" }}>{name}</p>
            <p style={{ color: "var(--text3)", fontSize: 12 }}>{role}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// ─── TestimonialsSection ──────────────────────────────────────────────────────
export default function TestimonialsSection() {
  const [ref, inView] = useInView();

  return (
    <section id="testimonials" style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHead
          refProp={ref}
          inView={inView}
          eyebrow="Testimonials"
          title={`Trusted by teams who<br /><span class="accent-grad">care about conversions.</span>`}
        />

        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap:                 18,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestiCard key={t.name} {...t} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
