import { useState } from "react";
import { SectionHead } from "../ui";
import { useInView } from "../../hooks/useScroll";
import { PLANS } from "../../data";

// ─── PricingCard ──────────────────────────────────────────────────────────────
function PricingCard({ name, price, period, highlight, cta, features, delay, onCTA }) {
  const [ref, inView] = useInView();
  const [hov, setHov] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position:            "relative",
        borderRadius:        20,
        padding:             28,
        display:             "flex",
        flexDirection:       "column",
        gap:                 20,
        opacity:             inView ? 1 : 0,
        transform:           inView ? "translateY(0)" : "translateY(28px)",
        transition:          `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms, box-shadow 0.3s`,
        background:          highlight ? "var(--btnBg)" : "var(--glass)",
        backdropFilter:      highlight ? undefined : "blur(20px)",
        WebkitBackdropFilter:highlight ? undefined : "blur(20px)",
        border:              highlight ? "none" : "1px solid var(--glassBdr)",
        boxShadow:           highlight ? "var(--btnGlow)" : (hov ? "var(--shadow)" : "none"),
      }}
    >
      {/* Popular badge */}
      {highlight && (
        <span
          style={{
            position:    "absolute",
            top:         -12,
            left:        "50%",
            transform:   "translateX(-50%)",
            background:  "var(--bg)",
            color:       "var(--accent)",
            border:      "1px solid var(--accent)",
            borderRadius: 20,
            padding:     "3px 12px",
            fontSize:    11,
            fontWeight:  800,
            whiteSpace:  "nowrap",
            boxShadow:   "0 0 12px var(--accentGlow)",
          }}
        >
          Most Popular
        </span>
      )}

      {/* Plan name + price */}
      <div>
        <p
          style={{
            fontSize:      11,
            fontWeight:    800,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color:         highlight ? "rgba(255,255,255,0.7)" : "var(--text2)",
            marginBottom:  10,
          }}
        >
          {name}
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
          <span
            style={{
              fontSize:   40,
              fontWeight: 900,
              fontFamily: "'Syne',sans-serif",
              color:      highlight ? "#fff" : "var(--text)",
              lineHeight: 1,
            }}
          >
            {price}
          </span>
          <span style={{ fontSize: 12, color: highlight ? "rgba(255,255,255,0.6)" : "var(--text3)", paddingBottom: 6 }}>
            /{period}
          </span>
        </div>
      </div>

      {/* Features list */}
      <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: highlight ? "rgba(255,255,255,0.85)" : "var(--text2)" }}>
            <span style={{ color: highlight ? "#fff" : "var(--accent)", fontSize: 11 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA button */}
      <button
        onClick={cta === "Start Free Trial" ? onCTA : undefined}
        style={{
          marginTop:    "auto",
          width:        "100%",
          padding:      "12px 0",
          borderRadius: 12,
          fontSize:     13,
          fontWeight:   700,
          fontFamily:   "'Syne',sans-serif",
          cursor:       "pointer",
          transition:   "all 0.25s",
          background:   highlight ? "var(--bg)" : "transparent",
          color:        "var(--accent)",
          border:       highlight ? "none" : "1px solid var(--accent)",
          boxShadow:    !highlight && hov ? "0 0 16px var(--accentGlow)" : "none",
        }}
      >
        {cta}
      </button>
    </div>
  );
}

// ─── PricingSection ───────────────────────────────────────────────────────────
export default function PricingSection({ onGenerate }) {
  const [ref, inView] = useInView();

  return (
    <section id="pricing" style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <SectionHead
          refProp={ref}
          inView={inView}
          eyebrow="Pricing"
          title={`Simple, transparent<br /><span class="accent-grad">pricing for every team.</span>`}
          sub="Start free, upgrade when ready. No hidden fees. Cancel anytime."
        />

        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap:                 18,
            maxWidth:            900,
            margin:              "0 auto",
          }}
        >
          {PLANS.map((p, i) => (
            <PricingCard key={p.name} {...p} delay={i * 100} onCTA={onGenerate} />
          ))}
        </div>
      </div>
    </section>
  );
}
