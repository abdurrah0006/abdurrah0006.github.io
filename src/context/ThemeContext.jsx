import { useCallback, useEffect, useMemo, useState } from "react";
import useThemedFavicon from "../hooks/useThemedFavicon";
import { wake } from "../hooks/scrollEngine";

import { ThemeContext } from "./theme";
const MODE_KEY = "portfolio-mode";

function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => document.documentElement.dataset.mode || "light");
  const [motionReduced, setMotionReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
      // The setting still applies for this visit if storage is unavailable.
    }
  }, [mode]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionReduced ? "reduced" : "full";
    wake();
  }, [motionReduced]);

  useThemedFavicon(mode);

  const toggleDarkMode = useCallback(() => {
    setMode((current) => current === "dark" ? "light" : "dark");
  }, []);

  const value = useMemo(
    () => ({ mode, motionReduced, toggleDarkMode }),
    [mode, motionReduced, toggleDarkMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default ThemeProvider;
