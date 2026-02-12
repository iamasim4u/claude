"use client";

import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useLocale } from "./Providers";
import { t, formatDateTime } from "@/lib/i18n";
import Image from "next/image";

interface Comment {
  id: string;
  content: string;
  hidden: boolean;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
  };
}

export default function CommentSection({ sectionId }: { sectionId: string }) {
  const { data: session } = useSession();
  const { locale } = useLocale();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [sectionId]);

  async function fetchComments() {
    try {
      const res = await fetch(`/api/comments?sectionId=${sectionId}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch {
      // silently fail
    }
  }

  async function handlePost() {
    if (!newComment.trim()) return;
    if (newComment.trim().length < 5) {
      setError(t(locale, "commentTooShort"));
      return;
    }
    if (newComment.length > 1000) {
      setError(t(locale, "commentTooLong"));
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionId, content: newComment.trim() }),
      });

      if (res.status === 429) {
        setError(t(locale, "rateLimited"));
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || t(locale, "error"));
        return;
      }

      setNewComment("");
      fetchComments();
    } catch {
      setError(t(locale, "error"));
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit(id: string) {
    if (editContent.trim().length < 5) {
      setError(t(locale, "commentTooShort"));
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: editContent.trim() }),
      });

      if (res.ok) {
        setEditingId(null);
        setEditContent("");
        fetchComments();
      } else {
        const data = await res.json();
        setError(data.error || t(locale, "error"));
      }
    } catch {
      setError(t(locale, "error"));
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm(t(locale, "deleteConfirm"))) return;

    try {
      const res = await fetch(`/api/comments/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchComments();
      }
    } catch {
      setError(t(locale, "error"));
    }
  }

  async function handleReport(commentId: string) {
    if (reportReason.trim().length < 5) return;

    try {
      const res = await fetch(`/api/comments/${commentId}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reportReason.trim() }),
      });

      if (res.ok) {
        setReportingId(null);
        setReportReason("");
      }
    } catch {
      // silently fail
    }
  }

  return (
    <section className="mt-12 pt-8 border-t" style={{ borderColor: "var(--border-color)" }}>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "comments")} ({comments.length})
      </h2>

      {/* Post comment */}
      {session?.user ? (
        <div className="mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t(locale, "writeComment")}
            maxLength={1000}
            rows={3}
            className="input-field resize-none"
          />
          <div className="flex items-center justify-between mt-2">
            <span
              className="text-xs"
              style={{ color: "var(--text-tertiary)" }}
            >
              {newComment.length}/1000
            </span>
            <button
              onClick={handlePost}
              disabled={loading || newComment.trim().length < 5}
              className="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t(locale, "postComment")}
            </button>
          </div>
          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}
        </div>
      ) : (
        <button
          onClick={() => signIn("google")}
          className="btn-secondary text-sm mb-8"
        >
          {t(locale, "signInToComment")}
        </button>
      )}

      {/* Comments list */}
      {comments.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          {t(locale, "noComments")}
        </p>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-lg"
              style={{
                backgroundColor: "var(--comment-bg)",
                opacity: comment.hidden ? 0.5 : 1,
              }}
            >
              {/* Author */}
              <div className="flex items-center gap-3 mb-3">
                {comment.user.image && (
                  <Image
                    src={comment.user.image}
                    alt={comment.user.name || ""}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                )}
                <div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {comment.user.name}
                  </span>
                  <span
                    className="text-xs block"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {formatDateTime(comment.createdAt, locale)}
                  </span>
                </div>
              </div>

              {/* Content or edit form */}
              {editingId === comment.id ? (
                <div>
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    maxLength={1000}
                    rows={3}
                    className="input-field resize-none text-sm"
                  />
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => handleEdit(comment.id)}
                      disabled={loading}
                      className="btn-primary text-xs"
                    >
                      {t(locale, "saveEdit")}
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="btn-ghost text-xs"
                    >
                      {t(locale, "cancelEdit")}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p
                    className="text-sm leading-relaxed whitespace-pre-wrap"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {comment.content}
                  </p>

                  {/* Actions */}
                  {session?.user && (
                    <div className="flex items-center gap-2 mt-3">
                      {session.user.id === comment.user.id && (
                        <>
                          <button
                            onClick={() => {
                              setEditingId(comment.id);
                              setEditContent(comment.content);
                            }}
                            className="text-xs btn-ghost"
                          >
                            {t(locale, "editComment")}
                          </button>
                          <button
                            onClick={() => handleDelete(comment.id)}
                            className="text-xs btn-ghost text-red-500"
                          >
                            {t(locale, "deleteComment")}
                          </button>
                        </>
                      )}
                      {session.user.id !== comment.user.id && (
                        <>
                          {reportingId === comment.id ? (
                            <div className="flex items-center gap-2 w-full">
                              <input
                                type="text"
                                value={reportReason}
                                onChange={(e) =>
                                  setReportReason(e.target.value)
                                }
                                placeholder={t(locale, "reportReason")}
                                maxLength={500}
                                className="input-field text-xs flex-1"
                              />
                              <button
                                onClick={() => handleReport(comment.id)}
                                className="btn-primary text-xs"
                              >
                                {t(locale, "submitReport")}
                              </button>
                              <button
                                onClick={() => setReportingId(null)}
                                className="btn-ghost text-xs"
                              >
                                {t(locale, "cancelReport")}
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setReportingId(comment.id)}
                              className="text-xs btn-ghost"
                              style={{ color: "var(--text-tertiary)" }}
                            >
                              {t(locale, "reportComment")}
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
