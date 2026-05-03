// ─── BackgroundEffects ────────────────────────────────────────────────────────
// Fixed ambient gradient blobs that sit behind all content.
// Receives `dark` to adjust opacity.
export default function BackgroundEffects({ dark }) {
  return (
    <div
      style={{
        position:      "fixed",
        inset:         0,
        pointerEvents: "none",
        zIndex:        0,
        overflow:      "hidden",
      }}
    >
      {/* Top-left cyan blob */}
      <div
        style={{
          position:     "absolute",
          width:        700,
          height:       700,
          top:          -150,
          left:         -100,
          borderRadius: "50%",
          background:   "radial-gradient(circle,var(--accentGlow) 0%,transparent 65%)",
          filter:       "blur(80px)",
          opacity:      dark ? 0.8 : 0.45,
        }}
      />

      {/* Right-center purple blob */}
      <div
        style={{
          position:     "absolute",
          width:        500,
          height:       500,
          top:          "40%",
          right:        -80,
          borderRadius: "50%",
          background:   "radial-gradient(circle,var(--accentGlow2) 0%,transparent 65%)",
          filter:       "blur(80px)",
          opacity:      dark ? 0.7 : 0.4,
        }}
      />

      {/* Bottom-center purple blob */}
      <div
        style={{
          position:     "absolute",
          width:        400,
          height:       400,
          bottom:       "10%",
          left:         "20%",
          borderRadius: "50%",
          background:   "radial-gradient(circle,var(--accentGlow2) 0%,transparent 65%)",
          filter:       "blur(100px)",
          opacity:      dark ? 0.5 : 0.3,
        }}
      />
    </div>
  );
}
