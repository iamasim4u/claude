"use client";

import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import WorkCard from "@/components/WorkCard";
import { useState } from "react";
import type { Work, Section } from "@prisma/client";

type WorkWithSections = Work & { sections: Pick<Section, "id">[] };

export default function WorksContent({
  works,
}: {
  works: WorkWithSections[];
}) {
  const { locale } = useLocale();
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = works.filter((w) => {
    if (typeFilter !== "all" && w.type !== typeFilter) return false;
    if (langFilter !== "all" && w.language !== langFilter) return false;
    if (
      search &&
      !w.title.toLowerCase().includes(search.toLowerCase()) &&
      !(w.description || "").toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const types = ["all", "poem", "short_story", "article", "novel"] as const;
  const langs = ["all", "en", "ar"] as const;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1
        className="text-3xl font-bold mb-8"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "works")}
      </h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t(locale, "search")}
          className="input-field max-w-md"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex flex-wrap gap-1.5">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
              style={{
                backgroundColor:
                  typeFilter === type ? "var(--accent)" : "transparent",
                color:
                  typeFilter === type ? "#1a1a2e" : "var(--text-secondary)",
                borderColor:
                  typeFilter === type ? "var(--accent)" : "var(--border-color)",
              }}
            >
              {t(locale, type as "all" | "poem" | "short_story" | "article" | "novel")}
            </button>
          ))}
        </div>
        <div
          className="w-px h-6 self-center hidden sm:block"
          style={{ backgroundColor: "var(--border-color)" }}
        />
        <div className="flex flex-wrap gap-1.5">
          {langs.map((lang) => {
            const label =
              lang === "all" ? t(locale, "allLanguages") : t(locale, lang);
            return (
              <button
                key={lang}
                onClick={() => setLangFilter(lang)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
                style={{
                  backgroundColor:
                    langFilter === lang ? "var(--accent)" : "transparent",
                  color:
                    langFilter === lang ? "#1a1a2e" : "var(--text-secondary)",
                  borderColor:
                    langFilter === lang
                      ? "var(--accent)"
                      : "var(--border-color)",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Works grid */}
      {filtered.length === 0 ? (
        <p
          className="text-center py-12"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t(locale, "noResults")}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      )}
    </div>
  );
}
