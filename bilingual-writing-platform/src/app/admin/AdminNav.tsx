"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/Providers";
import { t } from "@/lib/i18n";

export default function AdminNav() {
  const pathname = usePathname();
  const { locale } = useLocale();

  const links = [
    { href: "/admin", label: t(locale, "dashboard") },
    { href: "/admin/works", label: t(locale, "manageWorks") },
    { href: "/admin/comments", label: t(locale, "moderateComments") },
  ];

  return (
    <nav className="flex items-center gap-1 border-b pb-4" style={{ borderColor: "var(--border-color)" }}>
      <h1 className="text-lg font-semibold mr-6" style={{ color: "var(--accent)" }}>
        {t(locale, "admin")}
      </h1>
      {links.map((link) => {
        const isActive =
          link.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            style={{
              backgroundColor: isActive ? "var(--accent)" : "transparent",
              color: isActive ? "#1a1a2e" : "var(--text-secondary)",
            }}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
