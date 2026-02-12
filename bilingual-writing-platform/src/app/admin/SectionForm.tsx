"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";

interface SectionFormProps {
  workId?: string;
  initialData?: {
    id?: string;
    title: string;
    slug: string;
    content: string;
    orderIndex: number;
    published: boolean;
    workId?: string;
  };
}

export default function SectionForm({ workId, initialData }: SectionFormProps) {
  const router = useRouter();
  const { locale } = useLocale();
  const isEdit = !!initialData?.id;

  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    slug: initialData?.slug ?? "",
    content: initialData?.content ?? "",
    orderIndex: initialData?.orderIndex ?? 0,
    published: initialData?.published ?? false,
    workId: workId ?? initialData?.workId ?? "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url = isEdit
      ? `/api/admin/sections/${initialData!.id}`
      : "/api/admin/sections";
    const method = isEdit ? "PATCH" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to save");
        return;
      }

      router.push("/admin/works");
      router.refresh();
    } catch {
      setError("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      {/* Title */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "title")}
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => {
            setForm({
              ...form,
              title: e.target.value,
              slug: !isEdit ? generateSlug(e.target.value) : form.slug,
            });
          }}
          className="input-field"
          required
        />
      </div>

      {/* Slug */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "slug")}
        </label>
        <input
          type="text"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="input-field"
          required
          pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
        />
      </div>

      {/* Order Index */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "orderIndex")}
        </label>
        <input
          type="number"
          value={form.orderIndex}
          onChange={(e) =>
            setForm({ ...form, orderIndex: parseInt(e.target.value) || 0 })
          }
          className="input-field max-w-xs"
          min={0}
        />
      </div>

      {/* Content (Markdown) */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "content")} (Markdown)
        </label>
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="input-field resize-y font-mono text-sm"
          rows={20}
          required
        />
      </div>

      {/* Published */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => setForm({ ...form, published: e.target.checked })}
          className="w-4 h-4 rounded"
        />
        <span
          className="text-sm font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "published")}
        </span>
      </label>

      {/* Error */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary disabled:opacity-50"
        >
          {saving ? t(locale, "loading") : t(locale, "save")}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn-secondary"
        >
          {t(locale, "cancel")}
        </button>
      </div>
    </form>
  );
}
