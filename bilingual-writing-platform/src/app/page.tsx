import { prisma } from "@/lib/prisma";
import HomeContent from "./HomeContent";

export default async function HomePage() {
  const works = await prisma.work.findMany({
    where: { published: true },
    include: {
      sections: {
        where: { published: true },
        select: { id: true },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  return <HomeContent works={works} />;
}
