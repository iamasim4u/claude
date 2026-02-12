import { prisma } from "@/lib/prisma";
import AdminDashboard from "./AdminDashboard";

export default async function AdminPage() {
  const [workCount, commentCount, userCount, recentComments] =
    await Promise.all([
      prisma.work.count(),
      prisma.comment.count(),
      prisma.user.count(),
      prisma.comment.findMany({
        include: {
          user: { select: { name: true, image: true } },
          section: {
            select: {
              title: true,
              work: { select: { title: true } },
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  return (
    <AdminDashboard
      stats={{ workCount, commentCount, userCount }}
      recentComments={recentComments}
    />
  );
}
