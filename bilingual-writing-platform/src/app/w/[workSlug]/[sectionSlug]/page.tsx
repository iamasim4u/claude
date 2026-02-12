import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ReaderPage from "./ReaderPage";

export default async function SectionPage({
  params,
}: {
  params: Promise<{ workSlug: string; sectionSlug: string }>;
}) {
  const { workSlug, sectionSlug } = await params;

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

  const section = await prisma.section.findUnique({
    where: {
      workId_slug: { workId: work.id, slug: sectionSlug },
      published: true,
    },
  });

  if (!section) notFound();

  // Find prev/next sections
  const sectionIndex = work.sections.findIndex((s) => s.id === section.id);
  const prevSection = sectionIndex > 0 ? work.sections[sectionIndex - 1] : null;
  const nextSection =
    sectionIndex < work.sections.length - 1
      ? work.sections[sectionIndex + 1]
      : null;

  return (
    <ReaderPage
      work={work}
      section={section}
      prevSection={prevSection}
      nextSection={nextSection}
      sectionIndex={sectionIndex}
      totalSections={work.sections.length}
    />
  );
}
