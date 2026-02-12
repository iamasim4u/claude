"use client";

import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import WorkCard from "@/components/WorkCard";
import Link from "next/link";
import { useState } from "react";
import type { Work, Section } from "@prisma/client";

type WorkWithSections = Work & { sections: Pick<Section, "id">[] };

export default function HomeContent({ works }: { works: WorkWithSections[] }) {
  const { locale } = useLocale();
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");

  const filtered = works.filter((w) => {
    if (typeFilter !== "all" && w.type !== typeFilter) return false;
    if (langFilter !== "all" && w.language !== langFilter) return false;
    return true;
  });

  const types = ["all", "poem", "short_story", "article", "novel"] as const;
  const langs = ["all", "en", "ar"] as const;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-28 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {t(locale, "heroTitle")}
          </h1>
          <p
            className="text-lg sm:text-xl mb-8"
            style={{ color: "var(--text-secondary)" }}
          >
            {t(locale, "heroSubtitle")}
          </p>
          <Link href="/works" className="btn-primary text-base px-6 py-3">
            {t(locale, "browseAll")}
          </Link>
        </div>

        {/* Decorative element */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl pointer-events-none"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </section>

      {/* Filters + Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2
            className="text-2xl font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {t(locale, "latestWorks")}
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {/* Type filter */}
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
                    typeFilter === type
                      ? "var(--accent)"
                      : "var(--border-color)",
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

          {/* Language filter */}
          <div className="flex flex-wrap gap-1.5">
            {langs.map((lang) => {
              const label =
                lang === "all"
                  ? t(locale, "allLanguages")
                  : t(locale, lang);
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
      </section>
    </div>
  );
}
