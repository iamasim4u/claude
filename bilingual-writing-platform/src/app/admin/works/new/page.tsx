"use client";

import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";
import WorkForm from "../WorkForm";

export default function NewWorkPage() {
  const { locale } = useLocale();

  return (
    <div>
      <h2
        className="text-xl font-semibold mb-6"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "createWork")}
      </h2>
      <WorkForm />
    </div>
  );
}
