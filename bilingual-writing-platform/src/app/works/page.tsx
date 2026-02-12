import { prisma } from "@/lib/prisma";
import WorksContent from "./WorksContent";

export default async function WorksPage() {
  const works = await prisma.work.findMany({
    where: { published: true },
    include: {
      sections: {
        where: { published: true },
        select: { id: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return <WorksContent works={works} />;
}
