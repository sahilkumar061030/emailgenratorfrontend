import { useState, useRef } from "react";
import { GlowBtn } from "../ui";
import { generateBulkEmails } from "../../services/dummyApi";

// ─── CSVUploader ──────────────────────────────────────────────────────────────
// Upload a CSV, preview rows, bulk-generate personalized emails.
// Requires: npm install papaparse
export default function CSVUploader({ dark, tone }) {
  const [rows,    setRows]    = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err,     setErr]     = useState("");
  const inputRef = useRef();

  const handleFile = async (file) => {
    if (!file) return;
    setErr(""); setRows([]); setResults([]);

    // Dynamically import PapaParse (avoids hard dependency crash if not installed)
    let Papa;
    try {
      Papa = (await import("papaparse")).default;
    } catch {
      setErr("PapaParse not installed. Run: npm install papaparse");
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.data.length === 0) { setErr("CSV appears to be empty."); return; }
        setRows(result.data.slice(0, 10)); // preview max 10 rows
      },
      error: () => setErr("Failed to parse CSV. Check file format."),
    });
  };

  const handleBulkGenerate = async () => {
    if (rows.length === 0) return;
    setLoading(true);
    try {
      const out = await generateBulkEmails(rows, tone);
      setResults(out);
    } finally {
      setLoading(false);
    }
  };

  const downloadAll = () => {
    const content = results
      .map(({ row, email }, i) => `--- Email ${i + 1} (${row.name || row.Name || "Contact"}) ---\nSubject: ${email.subject}\n\n${email.body}`)
      .join("\n\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    a.download = "bulk-emails.txt";
    a.click();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Upload zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
        onDragOver={e => e.preventDefault()}
        style={{
          border:       "2px dashed var(--border)",
          borderRadius: 14,
          padding:      "28px 16px",
          textAlign:    "center",
          cursor:       "pointer",
          transition:   "border-color 0.2s",
          background:   dark ? "var(--bg3)" : "#f8faff",
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = "var(--accent)"}
        onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
      >
        <p style={{ fontSize: 24, marginBottom: 8 }}>📂</p>
        <p style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
          Drop CSV here or click to browse
        </p>
        <p style={{ fontSize: 11, color: "var(--text3)" }}>
          CSV should include columns: name, email, company
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])}
        />
      </div>

      {err && <p style={{ color: "#ef4444", fontSize: 12 }}>{err}</p>}

      {/* Row preview table */}
      {rows.length > 0 && (
        <div>
          <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text2)", marginBottom: 10 }}>
            Preview ({rows.length} rows)
          </p>
          <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid var(--border)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, color: "var(--text2)" }}>
              <thead>
                <tr style={{ background: "var(--bg3)" }}>
                  {Object.keys(rows[0]).map(k => (
                    <th key={k} style={{ padding: "8px 12px", textAlign: "left", fontWeight: 700, color: "var(--text)", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                    {Object.values(row).map((v, j) => (
                      <td key={j} style={{ padding: "8px 12px", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <GlowBtn onClick={handleBulkGenerate} style={{ minWidth: 160 }}>
              {loading
                ? <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 14, height: 14, border: "2px solid var(--btnText)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                    Generating…
                  </span>
                : `✦ Bulk Generate (${rows.length})`
              }
            </GlowBtn>
            {results.length > 0 && (
              <GlowBtn secondary onClick={downloadAll}>⬇ Download All</GlowBtn>
            )}
          </div>
        </div>
      )}

      {/* Bulk results */}
      {results.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
          <p style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text2)" }}>
            Generated Emails ({results.length})
          </p>
          {results.map(({ row, email }, i) => (
            <div
              key={i}
              style={{
                background:   dark ? "var(--bg3)" : "#f0f4ff",
                border:       "1px solid var(--border)",
                borderRadius: 12,
                padding:      "12px 14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent)" }}>
                  {row.name || row.Name || `Contact ${i + 1}`}
                </span>
                {(row.company || row.Company) && (
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>
                    · {row.company || row.Company}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>
                {email.subject}
              </p>
              <p style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.6, maxHeight: 80, overflow: "hidden" }}>
                {email.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
