import { useEffect, useState } from "react";

export function useTheme() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      return;
    }
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((value) => !value) };
}