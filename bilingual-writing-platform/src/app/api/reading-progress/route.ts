import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// POST /api/reading-progress
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { workId, sectionId } = body;
  if (!workId || !sectionId) {
    return NextResponse.json(
      { error: "workId and sectionId required" },
      { status: 400 }
    );
  }

  await prisma.readingProgress.upsert({
    where: {
      userId_workId: {
        userId: session.user.id,
        workId,
      },
    },
    create: {
      userId: session.user.id,
      workId,
      sectionId,
    },
    update: {
      sectionId,
    },
  });

  return NextResponse.json({ success: true });
}
