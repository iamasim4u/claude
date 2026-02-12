import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions, isAdminEmail } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return null;
  }
  return session;
}

// GET /api/admin/comments — list all comments for moderation
export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const comments = await prisma.comment.findMany({
    include: {
      user: { select: { id: true, name: true, email: true, image: true } },
      section: {
        select: {
          id: true,
          title: true,
          slug: true,
          work: { select: { id: true, title: true, slug: true } },
        },
      },
      reports: {
        include: {
          user: { select: { name: true, email: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(comments);
}

// PATCH /api/admin/comments — toggle hide/unhide
export async function PATCH(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { id, hidden } = body;
  if (!id || typeof hidden !== "boolean") {
    return NextResponse.json({ error: "id and hidden required" }, { status: 400 });
  }

  const comment = await prisma.comment.update({
    where: { id },
    data: { hidden },
  });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: hidden ? "HIDE_COMMENT" : "UNHIDE_COMMENT",
      target: `Comment ${id}`,
    },
  });

  return NextResponse.json(comment);
}
