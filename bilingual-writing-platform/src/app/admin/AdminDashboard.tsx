"use client";

import { useLocale } from "@/components/Providers";
import { t, formatDateTime } from "@/lib/i18n";
import Image from "next/image";

interface DashboardProps {
  stats: {
    workCount: number;
    commentCount: number;
    userCount: number;
  };
  recentComments: Array<{
    id: string;
    content: string;
    createdAt: Date;
    hidden: boolean;
    user: { name: string | null; image: string | null };
    section: { title: string; work: { title: string } };
  }>;
}

export default function AdminDashboard({
  stats,
  recentComments,
}: DashboardProps) {
  const { locale } = useLocale();

  const statCards = [
    { label: t(locale, "totalWorks"), value: stats.workCount },
    { label: t(locale, "totalComments"), value: stats.commentCount },
    { label: t(locale, "totalUsers"), value: stats.userCount },
  ];

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {statCards.map((stat) => (
          <div key={stat.label} className="card p-6 text-center">
            <p
              className="text-3xl font-bold mb-1"
              style={{ color: "var(--accent)" }}
            >
              {stat.value}
            </p>
            <p
              className="text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Recent comments */}
      <h2
        className="text-lg font-semibold mb-4"
        style={{ color: "var(--text-primary)" }}
      >
        {t(locale, "recentComments")}
      </h2>
      <div className="space-y-3">
        {recentComments.map((comment) => (
          <div key={comment.id} className="card p-4">
            <div className="flex items-start gap-3">
              {comment.user.image && (
                <Image
                  src={comment.user.image}
                  alt=""
                  width={28}
                  height={28}
                  className="rounded-full mt-0.5"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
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
                    on {comment.section.work.title} &middot;{" "}
                    {comment.section.title}
                  </span>
                  {comment.hidden && (
                    <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                      {t(locale, "hidden")}
                    </span>
                  )}
                </div>
                <p
                  className="text-sm truncate"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {comment.content}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {formatDateTime(comment.createdAt, locale)}
                </p>
              </div>
            </div>
          </div>
        ))}
        {recentComments.length === 0 && (
          <p style={{ color: "var(--text-tertiary)" }}>
            {t(locale, "noComments")}
          </p>
        )}
      </div>
    </div>
  );
}
