// ThemeToggle — a pill-shaped dark/light toggle switch
// Props:
//   dark     → boolean, current mode
//   onToggle → callback to flip mode
export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      style={{
        position:   "relative",
        width:      52,
        height:     28,
        borderRadius: 14,
        border:     "1px solid var(--glassBdr)",
        background: dark
          ? "rgba(0,245,255,0.10)"
          : "rgba(79,70,229,0.10)",
        cursor:     "pointer",
        flexShrink: 0,
        transition: "background 0.3s",
      }}
    >
      {/* Inset glow ring */}
      <span
        style={{
          position:   "absolute",
          inset:      0,
          borderRadius: 14,
          boxShadow:  dark
            ? "inset 0 0 10px rgba(0,245,255,0.20)"
            : "inset 0 0 10px rgba(79,70,229,0.15)",
          transition: "box-shadow 0.3s",
        }}
      />

      {/* Sun icon */}
      <span
        style={{
          position:  "absolute",
          left:      6,
          top:       "50%",
          transform: "translateY(-50%)",
          fontSize:  11,
          opacity:   dark ? 0.35 : 1,
          transition:"opacity 0.3s",
        }}
      >
        ☀️
      </span>

      {/* Moon icon */}
      <span
        style={{
          position:  "absolute",
          right:     6,
          top:       "50%",
          transform: "translateY(-50%)",
          fontSize:  11,
          opacity:   dark ? 1 : 0.35,
          transition:"opacity 0.3s",
        }}
      >
        🌙
      </span>

      {/* Sliding knob */}
      <span
        style={{
          position:     "absolute",
          top:          3,
          left:         dark ? 26 : 3,
          width:        20,
          height:       20,
          borderRadius: "50%",
          background:   "var(--accent)",
          boxShadow:    "0 0 8px var(--accentGlow)",
          transition:   "left 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />
    </button>
  );
}
