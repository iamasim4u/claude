"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";

interface WorkItem {
  id: string;
  title: string;
  slug: string;
  type: string;
  language: string;
  published: boolean;
  _count: { sections: number };
  sections: Array<{
    id: string;
    title: string;
    slug: string;
    orderIndex: number;
    published: boolean;
  }>;
}

export default function AdminWorksPage() {
  const { locale } = useLocale();
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWorks();
  }, []);

  async function fetchWorks() {
    const res = await fetch("/api/admin/works");
    if (res.ok) {
      setWorks(await res.json());
    }
    setLoading(false);
  }

  async function togglePublish(id: string, published: boolean) {
    await fetch(`/api/admin/works/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !published }),
    });
    fetchWorks();
  }

  async function deleteWork(id: string) {
    if (!confirm("Delete this work and all its sections?")) return;
    await fetch(`/api/admin/works/${id}`, { method: "DELETE" });
    fetchWorks();
  }

  if (loading) {
    return (
      <p style={{ color: "var(--text-tertiary)" }}>{t(locale, "loading")}</p>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-xl font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "manageWorks")}
        </h2>
        <Link href="/admin/works/new" className="btn-primary text-sm">
          + {t(locale, "createWork")}
        </Link>
      </div>

      <div className="space-y-4">
        {works.map((work) => (
          <div key={work.id} className="card p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3
                    className="font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {work.title}
                  </h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: work.published
                        ? "rgba(34,197,94,0.1)"
                        : "var(--bg-tertiary)",
                      color: work.published
                        ? "rgb(34,197,94)"
                        : "var(--text-tertiary)",
                    }}
                  >
                    {work.published
                      ? t(locale, "published")
                      : t(locale, "unpublished")}
                  </span>
                </div>
                <p
                  className="text-sm mb-2"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {t(locale, work.type as "poem" | "short_story" | "article" | "novel")} &middot;{" "}
                  {work.language === "ar" ? "العربية" : "English"} &middot;{" "}
                  {work._count.sections} sections &middot; /{work.slug}
                </p>

                {/* Sections list */}
                {work.sections.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {work.sections.map((section) => (
                      <div
                        key={section.id}
                        className="flex items-center justify-between text-sm py-1 px-3 rounded"
                        style={{ backgroundColor: "var(--bg-secondary)" }}
                      >
                        <span style={{ color: "var(--text-secondary)" }}>
                          #{section.orderIndex + 1} {section.title}
                          {!section.published && (
                            <span className="text-xs ml-2 opacity-50">
                              ({t(locale, "unpublished")})
                            </span>
                          )}
                        </span>
                        <Link
                          href={`/admin/sections/${section.id}/edit`}
                          className="text-xs"
                          style={{ color: "var(--accent)" }}
                        >
                          {t(locale, "editSection")}
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-1.5 shrink-0">
                <Link
                  href={`/admin/works/${work.id}/edit`}
                  className="btn-secondary text-xs"
                >
                  {t(locale, "editWork")}
                </Link>
                <Link
                  href={`/admin/works/${work.id}/sections/new`}
                  className="btn-secondary text-xs"
                >
                  + {t(locale, "createSection")}
                </Link>
                <button
                  onClick={() => togglePublish(work.id, work.published)}
                  className="btn-ghost text-xs"
                >
                  {work.published
                    ? t(locale, "unpublish")
                    : t(locale, "publish")}
                </button>
                <button
                  onClick={() => deleteWork(work.id)}
                  className="btn-ghost text-xs text-red-500"
                >
                  {t(locale, "delete")}
                </button>
              </div>
            </div>
          </div>
        ))}
        {works.length === 0 && (
          <p className="text-center py-8" style={{ color: "var(--text-tertiary)" }}>
            No works yet. Create your first one!
          </p>
        )}
      </div>
    </div>
  );
}
