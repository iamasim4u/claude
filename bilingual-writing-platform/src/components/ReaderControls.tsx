"use client";

import { useTheme, useLocale, useFontSize } from "./Providers";
import { t } from "@/lib/i18n";

export default function ReaderControls() {
  const { theme, toggleTheme } = useTheme();
  const { locale } = useLocale();
  const { fontSize, setFontSize } = useFontSize();

  const sizes = [
    { key: "small" as const, label: t(locale, "small") },
    { key: "medium" as const, label: t(locale, "medium") },
    { key: "large" as const, label: t(locale, "large") },
  ];

  return (
    <div
      className="flex items-center gap-4 py-3 px-4 rounded-lg border text-sm"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
      }}
    >
      {/* Font size */}
      <div className="flex items-center gap-2">
        <span
          className="text-xs font-medium"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t(locale, "fontSize")}
        </span>
        <div className="flex rounded-md overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
          {sizes.map((s) => (
            <button
              key={s.key}
              onClick={() => setFontSize(s.key)}
              className="px-3 py-1 text-xs font-medium transition-colors"
              style={{
                backgroundColor:
                  fontSize === s.key ? "var(--accent)" : "transparent",
                color: fontSize === s.key ? "#1a1a2e" : "var(--text-secondary)",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors"
        style={{ color: "var(--text-secondary)" }}
      >
        {theme === "dark" ? (
          <>
            <SunSmallIcon />
            {t(locale, "light")}
          </>
        ) : (
          <>
            <MoonSmallIcon />
            {t(locale, "dark")}
          </>
        )}
      </button>
    </div>
  );
}

function SunSmallIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

function MoonSmallIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}
