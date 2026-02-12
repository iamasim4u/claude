"use client";

import Link from "next/link";
import { useLocale } from "./Providers";
import { t, formatDate } from "@/lib/i18n";
import type { Work, Section } from "@prisma/client";

interface WorkCardProps {
  work: Work & { sections: Pick<Section, "id">[] };
}

export default function WorkCard({ work }: WorkCardProps) {
  const { locale } = useLocale();

  const typeLabel = t(locale, work.type as "poem" | "short_story" | "article" | "novel");
  const langDir = work.language === "ar" ? "rtl" : "ltr";

  return (
    <Link href={`/w/${work.slug}`}>
      <article
        className="card p-6 h-full flex flex-col gap-3 group cursor-pointer"
        dir={langDir}
      >
        {/* Type badge */}
        <div className="flex items-center gap-2">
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

        {/* Title */}
        <h3
          className="text-xl font-semibold leading-tight group-hover:opacity-80 transition-opacity"
          style={{ color: "var(--text-primary)" }}
        >
          {work.title}
        </h3>

        {/* Description */}
        {work.description && (
          <p
            className="text-sm leading-relaxed line-clamp-2 flex-1"
            style={{ color: "var(--text-secondary)" }}
          >
            {work.description}
          </p>
        )}

        {/* Meta */}
        <div
          className="flex items-center justify-between text-xs mt-auto pt-2"
          style={{
            color: "var(--text-tertiary)",
            borderTop: "1px solid var(--border-color)",
          }}
        >
          <span>{formatDate(work.createdAt, locale)}</span>
          {work.type === "novel" && (
            <span>
              {work.sections.length}{" "}
              {locale === "ar" ? "فصول" : "chapters"}
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
