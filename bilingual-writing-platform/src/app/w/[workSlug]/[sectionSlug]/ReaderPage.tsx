"use client";

import { useEffect } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useSession } from "next-auth/react";
import { useLocale, useFontSize } from "@/components/Providers";
import { t } from "@/lib/i18n";
import { remarkPlugins, rehypePlugins } from "@/lib/markdown";
import ReaderControls from "@/components/ReaderControls";
import CommentSection from "@/components/CommentSection";
import type { Work, Section } from "@prisma/client";

interface SectionSummary {
  id: string;
  title: string;
  slug: string;
  orderIndex: number;
}

interface ReaderPageProps {
  work: Work & { sections: SectionSummary[] };
  section: Section;
  prevSection: SectionSummary | null;
  nextSection: SectionSummary | null;
  sectionIndex: number;
  totalSections: number;
}

export default function ReaderPage({
  work,
  section,
  prevSection,
  nextSection,
  sectionIndex,
  totalSections,
}: ReaderPageProps) {
  const { data: session } = useSession();
  const { locale } = useLocale();
  const { fontSize } = useFontSize();
  const langDir = work.language === "ar" ? "rtl" : "ltr";
  const isMultiSection = totalSections > 1;
  const authorName = process.env.NEXT_PUBLIC_AUTHOR_NAME || "Author";

  // Track reading progress
  useEffect(() => {
    if (!session?.user) return;

    fetch("/api/reading-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ workId: work.id, sectionId: section.id }),
    }).catch(() => {});
  }, [session, work.id, section.id]);

  return (
    <article dir={langDir}>
      {/* Top bar with controls */}
      <div
        className="border-b"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="max-w-reader mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <Link
              href={`/w/${work.slug}`}
              className="text-sm transition-colors flex items-center gap-1"
              style={{ color: "var(--accent)" }}
            >
              <svg
                className={`w-4 h-4 ${langDir === "rtl" ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              {t(locale, "backToWork")}
            </Link>
            <ReaderControls />
          </div>
        </div>
      </div>

      {/* Reader content */}
      <div
        className={`max-w-reader mx-auto px-4 sm:px-8 py-10 sm:py-16 reader-font-${fontSize}`}
      >
        {/* Section header */}
        <header className="mb-10">
          {isMultiSection && (
            <p
              className="text-xs font-medium uppercase tracking-wider mb-2"
              style={{ color: "var(--text-tertiary)" }}
            >
              {work.title} &middot; {sectionIndex + 1}/{totalSections}
            </p>
          )}
          <h1
            className="text-2xl sm:text-3xl font-bold leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {section.title}
          </h1>
        </header>

        {/* Markdown content */}
        <div className="reader-content no-select">
          <ReactMarkdown
            remarkPlugins={remarkPlugins}
            rehypePlugins={rehypePlugins}
          >
            {section.content}
          </ReactMarkdown>
        </div>

        {/* Copyright notice */}
        <div
          className="mt-12 pt-6 border-t text-center text-xs no-select"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-tertiary)",
          }}
        >
          <p>&copy; {authorName} &mdash; All rights reserved.</p>
          <p dir="rtl" className="font-arabic mt-1">
            &copy; {authorName} &mdash; جميع الحقوق محفوظة.
          </p>
        </div>

        {/* Chapter navigation */}
        {isMultiSection && (
          <nav
            className="mt-10 pt-6 border-t flex items-center justify-between"
            style={{ borderColor: "var(--border-color)" }}
          >
            {prevSection ? (
              <Link
                href={`/w/${work.slug}/${prevSection.slug}`}
                className="btn-secondary text-sm flex items-center gap-2"
              >
                <svg
                  className={`w-4 h-4 ${langDir === "rtl" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                {t(locale, "previousChapter")}
              </Link>
            ) : (
              <div />
            )}
            {nextSection ? (
              <Link
                href={`/w/${work.slug}/${nextSection.slug}`}
                className="btn-primary text-sm flex items-center gap-2"
              >
                {t(locale, "nextChapter")}
                <svg
                  className={`w-4 h-4 ${langDir === "rtl" ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}

        {/* Comments */}
        <CommentSection sectionId={section.id} />
      </div>
    </article>
  );
}
