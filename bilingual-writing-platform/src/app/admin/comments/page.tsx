"use client";

import { useState, useEffect } from "react";
import { useLocale } from "@/components/Providers";
import { t, formatDateTime } from "@/lib/i18n";
import Image from "next/image";

interface AdminComment {
  id: string;
  content: string;
  hidden: boolean;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    email: string | null;
    image: string | null;
  };
  section: {
    id: string;
    title: string;
    slug: string;
    work: { id: string; title: string; slug: string };
  };
  reports: Array<{
    id: string;
    reason: string;
    user: { name: string | null; email: string | null };
  }>;
}

export default function AdminCommentsPage() {
  const { locale } = useLocale();
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, []);

  async function fetchComments() {
    const res = await fetch("/api/admin/comments");
    if (res.ok) {
      setComments(await res.json());
    }
    setLoading(false);
  }

  async function toggleHide(id: string, hidden: boolean) {
    await fetch("/api/admin/comments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, hidden: !hidden }),
    });
    fetchComments();
  }

  async function deleteComment(id: string) {
    if (!confirm("Delete this comment permanently?")) return;
    await fetch(`/api/comments/${id}`, { method: "DELETE" });
    fetchComments();
  }

  if (loading) {
    return (
      <p style={{ color: "var(--text-tertiary)" }}>{t(locale, "loading")}</p>
    );
  }

  return (
    <div>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "moderateComments")} ({comments.length})
      </h2>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="card p-5"
            style={{ opacity: comment.hidden ? 0.6 : 1 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                {/* Author info */}
                <div className="flex items-center gap-3 mb-2">
                  {comment.user.image && (
                    <Image
                      src={comment.user.image}
                      alt=""
                      width={24}
                      height={24}
                      className="rounded-full"
                    />
                  )}
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {comment.user.name}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {comment.user.email}
                  </span>
                  {comment.hidden && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                      {t(locale, "hidden")}
                    </span>
                  )}
                </div>

                {/* Location */}
                <p
                  className="text-xs mb-2"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  on &ldquo;{comment.section.work.title}&rdquo; &middot;{" "}
                  {comment.section.title} &middot;{" "}
                  {formatDateTime(comment.createdAt, locale)}
                </p>

                {/* Content */}
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {comment.content}
                </p>

                {/* Reports */}
                {comment.reports.length > 0 && (
                  <div
                    className="mt-3 p-3 rounded border"
                    style={{
                      borderColor: "rgba(239,68,68,0.3)",
                      backgroundColor: "rgba(239,68,68,0.05)",
                    }}
                  >
                    <p className="text-xs font-medium text-red-500 mb-1">
                      {comment.reports.length} report(s)
                    </p>
                    {comment.reports.map((report) => (
                      <p key={report.id} className="text-xs text-red-400">
                        {report.user.name}: {report.reason}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  onClick={() => toggleHide(comment.id, comment.hidden)}
                  className="btn-secondary text-xs"
                >
                  {comment.hidden
                    ? t(locale, "unhideComment")
                    : t(locale, "hideComment")}
                </button>
                <button
                  onClick={() => deleteComment(comment.id)}
                  className="btn-ghost text-xs text-red-500"
                >
                  {t(locale, "delete")}
                </button>
              </div>
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p
            className="text-center py-8"
            style={{ color: "var(--text-tertiary)" }}
          >
            {t(locale, "noComments")}
          </p>
        )}
      </div>
    </div>
  );
}
