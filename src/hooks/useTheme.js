import { useState } from "react";
import { DARK, LIGHT, buildVars } from "../theme";

/**
 * useTheme — manages dark/light theme state
 * Returns: { dark, theme, vars, toggleTheme }
 *   dark        → boolean, true = dark mode
 *   theme       → the full token object (DARK or LIGHT)
 *   vars        → CSS-variable style object to spread on root div
 *   toggleTheme → call to flip dark/light
 */
export function useTheme() {
  const [dark, setDark] = useState(true);
  const theme = dark ? DARK : LIGHT;
  const vars  = buildVars(theme);
  return { dark, theme, vars, toggleTheme: () => setDark(d => !d) };
}
