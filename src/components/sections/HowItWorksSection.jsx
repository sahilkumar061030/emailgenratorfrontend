import { useInView } from "../../hooks/useScroll";
import { STEPS } from "../../data";

// ─── HowItWorksSection ────────────────────────────────────────────────────────
export default function HowItWorksSection() {
  const [headRef, headInView] = useInView();

  return (
    <section id="how-it-works" style={{ position: "relative", zIndex: 1, padding: "80px 24px" }}>
      <div
        style={{
          maxWidth:            1120,
          margin:              "0 auto",
          display:             "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap:                 64,
          alignItems:          "center",
        }}
      >
        {/* Left: heading copy */}
        <div
          ref={headRef}
          style={{
            opacity:    headInView ? 1 : 0,
            transform:  headInView ? "none" : "translateX(-24px)",
            transition: "opacity 0.6s, transform 0.6s",
          }}
        >
          <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>
            How It Works
          </p>
          <h2
            style={{
              fontSize:   "clamp(1.8rem,3.5vw,2.6rem)",
              fontWeight: 900,
              fontFamily: "'Syne',sans-serif",
              color:      "var(--text)",
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            From blank page to<br />
            <span className="accent-grad">sent email in 3 steps.</span>
          </h2>
          <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.75, maxWidth: 380 }}>
            No complex setup. No learning curve. Describe your goal and AI does the rest.
          </p>
        </div>

        {/* Right: steps */}
        <div>
          {STEPS.map((s, i) => {
            const [ref, inView] = useInView();
            return (
              <div
                key={s.num}
                ref={ref}
                style={{
                  display:    "flex",
                  gap:        18,
                  alignItems: "flex-start",
                  opacity:    inView ? 1 : 0,
                  transform:  inView ? "translateX(0)" : "translateX(-24px)",
                  transition: `opacity 0.6s ${i * 120}ms, transform 0.6s ${i * 120}ms`,
                }}
              >
                {/* Step number + connector line */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      width:        44,
                      height:       44,
                      borderRadius: 14,
                      background:   "var(--btnBg)",
                      display:      "flex",
                      alignItems:   "center",
                      justifyContent: "center",
                      fontSize:     13,
                      fontWeight:   900,
                      color:        "var(--btnText)",
                      fontFamily:   "'Syne',sans-serif",
                      boxShadow:    "0 0 16px var(--accentGlow)",
                      flexShrink:   0,
                    }}
                  >
                    {s.num}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      style={{
                        width:      1,
                        flex:       1,
                        minHeight:  40,
                        marginTop:  8,
                        background: "linear-gradient(to bottom, var(--accent), transparent)",
                        opacity:    0.3,
                      }}
                    />
                  )}
                </div>

                {/* Step text */}
                <div style={{ paddingBottom: 28 }}>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "var(--text)", fontSize: 15, marginBottom: 6 }}>
                    {s.title}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.7, maxWidth: 300 }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
