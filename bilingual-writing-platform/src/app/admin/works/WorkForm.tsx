"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";

interface WorkFormProps {
  initialData?: {
    id?: string;
    title: string;
    slug: string;
    type: string;
    language: string;
    description: string | null;
    coverImage: string | null;
    published: boolean;
  };
}

export default function WorkForm({ initialData }: WorkFormProps) {
  const router = useRouter();
  const { locale } = useLocale();
  const isEdit = !!initialData?.id;

  const [form, setForm] = useState({
    title: initialData?.title ?? "",
    slug: initialData?.slug ?? "",
    type: initialData?.type ?? "poem",
    language: initialData?.language ?? "en",
    description: initialData?.description ?? "",
    coverImage: initialData?.coverImage ?? "",
    published: initialData?.published ?? false,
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
      ? `/api/admin/works/${initialData!.id}`
      : "/api/admin/works";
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
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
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
        <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
          URL-friendly: lowercase, hyphens only (e.g., my-poem-title)
        </p>
      </div>

      {/* Type + Language row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--text-primary)" }}
          >
            {t(locale, "type")}
          </label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="input-field"
          >
            <option value="poem">{t(locale, "poem")}</option>
            <option value="short_story">{t(locale, "short_story")}</option>
            <option value="article">{t(locale, "article")}</option>
            <option value="novel">{t(locale, "novel")}</option>
          </select>
        </div>
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--text-primary)" }}
          >
            Language
          </label>
          <select
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
            className="input-field"
          >
            <option value="en">English</option>
            <option value="ar">العربية (Arabic)</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "description")}
        </label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="input-field resize-none"
          rows={3}
        />
      </div>

      {/* Cover Image */}
      <div>
        <label
          className="block text-sm font-medium mb-1.5"
          style={{ color: "var(--text-primary)" }}
        >
          {t(locale, "coverImage")}
        </label>
        <input
          type="url"
          value={form.coverImage}
          onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
          className="input-field"
          placeholder="https://..."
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
        <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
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
