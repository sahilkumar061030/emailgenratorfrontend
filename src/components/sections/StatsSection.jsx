import { GlassCard } from "../ui";
import { useInView } from "../../hooks/useScroll";
import { METRICS } from "../../data";

// ─── StatItem ─────────────────────────────────────────────────────────────────
function StatItem({ val, label, delay }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        textAlign:  "center",
        opacity:    inView ? 1 : 0,
        transform:  inView ? "scale(1)" : "scale(0.8)",
        transition: `opacity 0.5s ${delay}ms, transform 0.5s ${delay}ms`,
      }}
    >
      <p
        style={{
          fontSize:    "clamp(2rem,4vw,2.8rem)",
          fontWeight:  900,
          fontFamily:  "'Syne',sans-serif",
          color:       "var(--accent)",
          textShadow:  "0 0 20px var(--accentGlow)",
          lineHeight:  1.1,
          marginBottom: 4,
        }}
      >
        {val}
      </p>
      <p style={{ color: "var(--text2)", fontSize: 13 }}>{label}</p>
    </div>
  );
}

// ─── StatsSection ─────────────────────────────────────────────────────────────
export default function StatsSection() {
  return (
    <section style={{ position: "relative", zIndex: 1, padding: "0 24px 80px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <GlassCard style={{ padding: "40px 48px" }}>
          <div
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
              gap:                 32,
            }}
          >
            {METRICS.map((m, i) => (
              <StatItem key={m.label} {...m} delay={i * 100} />
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
