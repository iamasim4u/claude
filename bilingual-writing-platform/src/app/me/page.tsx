import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import ProfileContent from "./ProfileContent";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  const readingProgress = await prisma.readingProgress.findMany({
    where: { userId: session.user.id },
    include: {
      work: {
        select: { id: true, title: true, slug: true, type: true, language: true },
      },
      section: {
        select: { id: true, title: true, slug: true },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 20,
  });

  return (
    <ProfileContent
      user={session.user}
      readingProgress={readingProgress}
    />
  );
}
