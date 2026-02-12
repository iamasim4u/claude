"use client";

import { useLocale } from "./Providers";
import { t } from "@/lib/i18n";

export default function Footer() {
  const { locale } = useLocale();
  const authorName =
    process.env.NEXT_PUBLIC_AUTHOR_NAME || "Author";
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm" style={{ color: "var(--text-tertiary)" }}>
          <p>
            &copy; {year} {authorName} &mdash; {t(locale, "copyright")}
          </p>
          <p className="text-center" dir={locale === "ar" ? "ltr" : "rtl"}>
            {locale === "en" ? (
              <span dir="rtl" className="font-arabic">
                &copy; {authorName} &mdash; جميع الحقوق محفوظة
              </span>
            ) : (
              <span dir="ltr">
                &copy; {authorName} &mdash; All rights reserved.
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
