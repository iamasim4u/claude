"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import SectionForm from "../../../SectionForm";

export default function EditSectionPage() {
  const { locale } = useLocale();
  const params = useParams();
  const [section, setSection] = useState<null | {
    id: string;
    title: string;
    slug: string;
    content: string;
    orderIndex: number;
    published: boolean;
    workId: string;
  }>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/sections/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setSection(data);
        setLoading(false);
      });
  }, [params.id]);

  if (loading || !section) {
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
        {t(locale, "editSection")}: {section.title}
      </h2>
      <SectionForm initialData={section} />
    </div>
  );
}
