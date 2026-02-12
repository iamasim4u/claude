"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale } from "@/components/Providers";
import { t, formatDate } from "@/lib/i18n";

interface ReadingProgressItem {
  id: string;
  updatedAt: Date;
  work: {
    id: string;
    title: string;
    slug: string;
    type: string;
    language: string;
  };
  section: {
    id: string;
    title: string;
    slug: string;
  };
}

interface ProfileContentProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
  readingProgress: ReadingProgressItem[];
}

export default function ProfileContent({
  user,
  readingProgress,
}: ProfileContentProps) {
  const { locale } = useLocale();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      {/* Profile header */}
      <div className="flex items-center gap-4 mb-10">
        {user.image && (
          <Image
            src={user.image}
            alt={user.name || ""}
            width={64}
            height={64}
            className="rounded-full"
          />
        )}
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {user.name || t(locale, "myProfile")}
          </h1>
          <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
            {user.email}
          </p>
        </div>
      </div>

      {/* Reading history */}
      <h2
        className="text-xl font-semibold mb-6"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "recentlyRead")}
      </h2>

      {readingProgress.length === 0 ? (
        <div className="text-center py-12">
          <p style={{ color: "var(--text-tertiary)" }}>
            {t(locale, "noReadingHistory")}
          </p>
          <Link href="/works" className="btn-primary mt-4 inline-block">
            {t(locale, "browseAll")}
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {readingProgress.map((rp) => (
            <Link
              key={rp.id}
              href={`/w/${rp.work.slug}/${rp.section.slug}`}
              className="card flex items-center justify-between p-4 group"
            >
              <div>
                <span
                  className="font-medium group-hover:opacity-80 transition-opacity block"
                  style={{ color: "var(--text-primary)" }}
                >
                  {rp.work.title}
                </span>
                <span
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {rp.section.title}
                </span>
              </div>
              <div className="text-end">
                <span
                  className="text-xs block"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {formatDate(rp.updatedAt, locale)}
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  {t(locale, "continueReading")} &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
