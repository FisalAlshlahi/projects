"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "ar" | "en";
type Theme = "light" | "dark";

interface LanguageContextValue {
  lang: Locale;
  setLang: (l: Locale) => void;
  toggle: () => void;
}

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ar",
  setLang: () => {},
  toggle: () => {},
});

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggle: () => {},
});

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("dark");

  // نقرأ التفضيلات المحفوظة بعد التحميل (تم ضبطها مبكراً عبر السكربت في <head>)
  useEffect(() => {
    const savedLang = (localStorage.getItem("lang") as Locale) || "ar";
    setLangState(savedLang);
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  }, []);

  const setLang = (l: Locale) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  };

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("theme", next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle: toggleTheme }}>
      <LanguageContext.Provider value={{ lang, setLang, toggle: toggleLang }}>
        {children}
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
export const useTheme = () => useContext(ThemeContext);
