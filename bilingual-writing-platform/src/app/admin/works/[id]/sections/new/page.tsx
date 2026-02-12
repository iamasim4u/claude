"use client";

import { useParams } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import SectionForm from "../../../../SectionForm";

export default function NewSectionPage() {
  const { locale } = useLocale();
  const params = useParams();

  return (
    <div>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "createSection")}
      </h2>
      <SectionForm workId={params.id as string} />
    </div>
  );
}
