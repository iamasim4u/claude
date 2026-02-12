import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reportSchema } from "@/lib/validations";

// POST /api/comments/[id]/report
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = reportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  // Check comment exists
  const comment = await prisma.comment.findUnique({ where: { id } });
  if (!comment) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Don't report own comment
  if (comment.userId === session.user.id) {
    return NextResponse.json(
      { error: "Cannot report your own comment" },
      { status: 400 }
    );
  }

  // Upsert to prevent duplicate reports
  await prisma.commentReport.upsert({
    where: {
      commentId_userId: {
        commentId: id,
        userId: session.user.id,
      },
    },
    create: {
      commentId: id,
      userId: session.user.id,
      reason: parsed.data.reason,
    },
    update: {
      reason: parsed.data.reason,
    },
  });

  return NextResponse.json({ success: true });
}
