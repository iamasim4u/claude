"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import WorkForm from "../../WorkForm";

export default function EditWorkPage() {
  const { locale } = useLocale();
  const params = useParams();
  const [work, setWork] = useState<null | {
    id: string;
    title: string;
    slug: string;
    type: string;
    language: string;
    description: string | null;
    coverImage: string | null;
    published: boolean;
  }>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/works/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setWork(data);
        setLoading(false);
      });
  }, [params.id]);

  if (loading || !work) {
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
        {t(locale, "editWork")}: {work.title}
      </h2>
      <WorkForm initialData={work} />
    </div>
  );
}
