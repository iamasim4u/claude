import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import WorkDetailContent from "./WorkDetailContent";

export default async function WorkPage({
  params,
}: {
  params: Promise<{ workSlug: string }>;
}) {
  const { workSlug } = await params;

  const work = await prisma.work.findUnique({
    where: { slug: workSlug, published: true },
    include: {
      sections: {
        where: { published: true },
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          title: true,
          slug: true,
          orderIndex: true,
        },
      },
    },
  });

  if (!work) notFound();

  return <WorkDetailContent work={work} />;
}
