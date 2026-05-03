import { useState } from "react";
import { GlowBtn, Spinner } from "../ui";
import PromptInput from "./PromptInput";
import OutputCard from "./OutputCard";
import VariationTabs from "./VariationTabs";
import ImprovePanel from "./ImprovePanel";
import CSVUploader from "./CSVUploader";
import { generateEmail } from "../../services/dummyApi";

// ─── Tab bar ──────────────────────────────────────────────────────────────────
function TabBar({ active, onChange }) {
  const tabs = ["✦ Generate", "📂 CSV Bulk"];
  return (
    <div style={{ display: "flex", gap: 4, padding: "4px", background: "var(--bg3)", borderRadius: 12, marginBottom: 20 }}>
      {tabs.map((t, i) => (
        <button
          key={t}
          onClick={() => onChange(i)}
          style={{
            flex:         1,
            padding:      "8px 0",
            borderRadius: 9,
            fontSize:     12,
            fontWeight:   700,
            fontFamily:   "'Syne',sans-serif",
            cursor:       "pointer",
            transition:   "all 0.2s",
            border:       "none",
            background:   active === i ? "var(--btnBg)" : "transparent",
            color:        active === i ? "var(--btnText)" : "var(--text2)",
            boxShadow:    active === i ? "0 0 12px var(--accentGlow)" : "none",
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

// ─── EmailGenerator ───────────────────────────────────────────────────────────
// The full generator modal — opened from anywhere via onClose prop.
// Props:
//   dark    → boolean
//   onClose → close callback
export default function EmailGenerator({ dark, onClose }) {
  const [tab,      setTab]      = useState(0);
  const [prompt,   setPrompt]   = useState("");
  const [tone,     setTone]     = useState("Professional");
  const [recip,    setRecip]    = useState("Client");
  const [loading,  setLoading]  = useState(false);
  const [results,  setResults]  = useState([]);   // array of { subject, body }
  const [activeVar,setActiveVar]= useState(0);
  const [err,      setErr]      = useState("");

  const panelBg = dark ? "#080d1a" : "#ffffff";

  // ── Generate one email (or additional variant) ──
  const generate = async () => {
    if (!prompt.trim()) { setErr("Please enter a prompt first."); return; }
    setErr("");
    setLoading(true);
    try {
      const email = await generateEmail(prompt.trim(), tone, recip);
      setResults(prev => [...prev, email]);
      setActiveVar(results.length); // select the newest variant
    } catch {
      setErr("Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Regenerate the currently active variant ──
  const regenerate = async () => {
    setLoading(true);
    try {
      const email = await generateEmail(prompt.trim() || "Write a professional email", tone, recip);
      setResults(prev => {
        const next = [...prev];
        next[activeVar] = email;
        return next;
      });
    } catch {
      setErr("Regeneration failed.");
    } finally {
      setLoading(false);
    }
  };

  // ── Improve current variant ──
  const improve = async (instruction) => {
    const current = results[activeVar];
    if (!current) return;
    const improvePrompt = `${instruction}\n\nOriginal email:\nSubject: ${current.subject}\n\n${current.body}`;
    setLoading(true);
    try {
      const improved = await generateEmail(improvePrompt, tone, recip);
      setResults(prev => {
        const next = [...prev];
        next[activeVar] = improved;
        return next;
      });
    } catch {
      setErr("Improvement failed.");
    } finally {
      setLoading(false);
    }
  };

  const currentResult = results[activeVar] || null;

  return (
    <div
      style={{
        position:       "fixed",
        inset:          0,
        zIndex:         1000,
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        padding:        16,
        animation:      "modalBgIn 0.3s ease forwards",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position:   "absolute",
          inset:      0,
          background: dark ? "rgba(5,8,16,0.90)" : "rgba(15,23,42,0.60)",
          backdropFilter: "blur(6px)",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position:    "relative",
          zIndex:      1,
          width:       "100%",
          maxWidth:    640,
          maxHeight:   "90vh",
          overflowY:   "auto",
          background:  panelBg,
          border:      "1px solid var(--glassBdr)",
          borderRadius: 24,
          boxShadow:   dark
            ? "0 0 60px rgba(0,245,255,0.12),0 0 120px rgba(139,92,246,0.08)"
            : "0 24px 80px rgba(79,70,229,0.18)",
          animation:    "modalIn 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards",
          scrollbarWidth: "thin",
        }}
      >
        {/* ── Sticky header ── */}
        <div
          style={{
            padding:        "20px 24px 18px",
            borderBottom:   "1px solid var(--border)",
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            position:       "sticky",
            top:            0,
            zIndex:         2,
            background:     panelBg,
            borderRadius:   "24px 24px 0 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width:        36,
                height:       36,
                borderRadius: 11,
                background:   "var(--btnBg)",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                color:        "var(--btnText)",
                fontSize:     16,
                fontWeight:   900,
                boxShadow:    "0 0 14px var(--accentGlow)",
              }}
            >
              ✦
            </div>
            <div>
              <p style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 17, color: "var(--text)" }}>
                AI Email Generator
              </p>
              <p style={{ fontSize: 12, color: "var(--text2)", marginTop: 2 }}>
                Describe your goal — AI writes variants instantly.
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

        {/* ── Body ── */}
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Tab switcher */}
          <TabBar active={tab} onChange={setTab} />

          {/* ── Tab 0: Generate ── */}
          {tab === 0 && (
            <>
              <PromptInput
                prompt={prompt} setPrompt={p => { setPrompt(p); setErr(""); }}
                tone={tone}     setTone={setTone}
                recip={recip}   setRecip={setRecip}
                err={err}       dark={dark}
              />

              {/* Generate button */}
              <GlowBtn onClick={generate} full style={{ padding: "14px 0", fontSize: 15 }}>
                {loading
                  ? <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Spinner /> Generating your email…
                    </span>
                  : results.length === 0 ? "✦ Generate Email" : "+ Add Variant"
                }
              </GlowBtn>

              {/* Variant tabs (show only if >1 result) */}
              {results.length > 1 && (
                <VariationTabs
                  count={results.length}
                  active={activeVar}
                  onChange={setActiveVar}
                />
              )}

              {/* Output card */}
              {currentResult && !loading && (
                <>
                  <OutputCard
                    result={currentResult}
                    tone={tone}
                    dark={dark}
                    onRegen={regenerate}
                  />
                  <ImprovePanel onImprove={improve} />
                </>
              )}
            </>
          )}

          {/* ── Tab 1: CSV Bulk ── */}
          {tab === 1 && (
            <CSVUploader dark={dark} tone={tone} />
          )}
        </div>
      </div>
    </div>
  );
}
