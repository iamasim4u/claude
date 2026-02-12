"use client";

import { SessionProvider } from "next-auth/react";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type { Locale } from "@/lib/i18n";

// ─── Theme Context ─────────────────────────────────────────────

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

// ─── Locale Context ────────────────────────────────────────────

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: "ltr" | "rtl";
}

const LocaleContext = createContext<LocaleContextType>({
  locale: "en",
  setLocale: () => {},
  dir: "ltr",
});

export function useLocale() {
  return useContext(LocaleContext);
}

// ─── Font Size Context ─────────────────────────────────────────

type FontSize = "small" | "medium" | "large";

interface FontSizeContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

const FontSizeContext = createContext<FontSizeContextType>({
  fontSize: "medium",
  setFontSize: () => {},
});

export function useFontSize() {
  return useContext(FontSizeContext);
}

// ─── Combined Provider ─────────────────────────────────────────

export default function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocaleState] = useState<Locale>("en");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const savedLocale = localStorage.getItem("locale") as Locale | null;
    const savedFontSize = localStorage.getItem("fontSize") as FontSize | null;

    if (savedTheme) setTheme(savedTheme);
    if (savedLocale) setLocaleState(savedLocale);
    if (savedFontSize) setFontSizeState(savedFontSize);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    root.setAttribute("lang", locale);
    localStorage.setItem("locale", locale);
  }, [locale, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("fontSize", fontSize);
  }, [fontSize, mounted]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const setLocale = (l: Locale) => setLocaleState(l);
  const setFontSize = (s: FontSize) => setFontSizeState(s);

  // Prevent flash of unstyled content
  if (!mounted) {
    return (
      <SessionProvider>
        <div style={{ visibility: "hidden" }}>{children}</div>
      </SessionProvider>
    );
  }

  return (
    <SessionProvider>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <LocaleContext.Provider
          value={{ locale, setLocale, dir: locale === "ar" ? "rtl" : "ltr" }}
        >
          <FontSizeContext.Provider value={{ fontSize, setFontSize }}>
            {children}
          </FontSizeContext.Provider>
        </LocaleContext.Provider>
      </ThemeContext.Provider>
    </SessionProvider>
  );
}
