"use client";

import Link from "next/link";
import { useLocale } from "@/components/Providers";
import { t, formatDate } from "@/lib/i18n";
import type { Work } from "@prisma/client";

interface SectionSummary {
  id: string;
  title: string;
  slug: string;
  orderIndex: number;
}

interface WorkDetailProps {
  work: Work & { sections: SectionSummary[] };
}

export default function WorkDetailContent({ work }: WorkDetailProps) {
  const { locale } = useLocale();
  const langDir = work.language === "ar" ? "rtl" : "ltr";
  const typeLabel = t(locale, work.type as "poem" | "short_story" | "article" | "novel");

  const isSingleSection = work.sections.length === 1;
  const firstSection = work.sections[0];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12" dir={langDir}>
      {/* Breadcrumb */}
      <nav className="mb-8">
        <Link
          href="/works"
          className="text-sm transition-colors"
          style={{ color: "var(--accent)" }}
        >
          &larr; {t(locale, "works")}
        </Link>
      </nav>

      {/* Work header */}
      <header className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <span
            className="text-xs font-medium px-2.5 py-0.5 rounded-full"
            style={{
              backgroundColor: "var(--bg-tertiary)",
              color: "var(--text-secondary)",
            }}
          >
            {typeLabel}
          </span>
          <span
            className="text-xs"
            style={{ color: "var(--text-tertiary)" }}
          >
            {work.language === "ar" ? "العربية" : "English"}
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold mb-4 leading-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {work.title}
        </h1>

        {work.description && (
          <p
            className="text-base sm:text-lg leading-relaxed mb-4"
            style={{ color: "var(--text-secondary)" }}
          >
            {work.description}
          </p>
        )}

        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          {t(locale, "publishedOn")}: {formatDate(work.createdAt, locale)}
        </p>
      </header>

      {/* Single-section: go straight to reading */}
      {isSingleSection && firstSection ? (
        <Link
          href={`/w/${work.slug}/${firstSection.slug}`}
          className="btn-primary text-base px-6 py-3"
        >
          {t(locale, "readNow")}
        </Link>
      ) : (
        /* Multi-section: table of contents */
        <div>
          <h2
            className="text-xl font-semibold mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            {t(locale, "tableOfContents")}
          </h2>
          <div className="space-y-2">
            {work.sections.map((section, index) => (
              <Link
                key={section.id}
                href={`/w/${work.slug}/${section.slug}`}
                className="card flex items-center justify-between p-4 group"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="text-sm font-medium w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--bg-tertiary)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {index + 1}
                  </span>
                  <span
                    className="font-medium group-hover:opacity-80 transition-opacity"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {section.title}
                  </span>
                </div>
                <ChevronIcon dir={langDir} />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ChevronIcon({ dir }: { dir: string }) {
  return (
    <svg
      className={`w-5 h-5 ${dir === "rtl" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      style={{ color: "var(--text-tertiary)" }}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}
