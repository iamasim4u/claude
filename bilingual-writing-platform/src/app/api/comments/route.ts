import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { commentSchema } from "@/lib/validations";
import { rateLimit, COMMENT_RATE_LIMIT } from "@/lib/rate-limit";

// GET /api/comments?sectionId=xxx
export async function GET(req: NextRequest) {
  const sectionId = req.nextUrl.searchParams.get("sectionId");
  if (!sectionId) {
    return NextResponse.json({ error: "sectionId required" }, { status: 400 });
  }

  const comments = await prisma.comment.findMany({
    where: { sectionId, hidden: false },
    include: {
      user: {
        select: { id: true, name: true, image: true },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json(comments);
}

// POST /api/comments
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Rate limit by user ID + IP fallback
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  const userKey = `comment:${session.user.id}`;
  const ipKey = `comment:ip:${ip}`;

  const userLimit = rateLimit(userKey, COMMENT_RATE_LIMIT);
  const ipLimit = rateLimit(ipKey, COMMENT_RATE_LIMIT);

  if (!userLimit.success || !ipLimit.success) {
    return NextResponse.json({ error: "Rate limited" }, { status: 429 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = commentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  // Verify section exists
  const section = await prisma.section.findUnique({
    where: { id: parsed.data.sectionId },
  });
  if (!section) {
    return NextResponse.json({ error: "Section not found" }, { status: 404 });
  }

  const comment = await prisma.comment.create({
    data: {
      sectionId: parsed.data.sectionId,
      userId: session.user.id,
      content: parsed.data.content,
    },
    include: {
      user: {
        select: { id: true, name: true, image: true },
      },
    },
  });

  return NextResponse.json(comment, { status: 201 });
}
