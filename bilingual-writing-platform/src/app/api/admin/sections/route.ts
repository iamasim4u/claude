import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions, isAdminEmail } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sectionSchema } from "@/lib/validations";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return null;
  }
  return session;
}

// POST /api/admin/sections
export async function POST(req: NextRequest) {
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

  const parsed = sectionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  if (!parsed.data.workId) {
    return NextResponse.json(
      { error: "workId is required" },
      { status: 400 }
    );
  }

  // Auto-set orderIndex if not provided
  let orderIndex = parsed.data.orderIndex ?? 0;
  if (parsed.data.orderIndex === undefined) {
    const maxSection = await prisma.section.findFirst({
      where: { workId: parsed.data.workId },
      orderBy: { orderIndex: "desc" },
    });
    orderIndex = maxSection ? maxSection.orderIndex + 1 : 0;
  }

  const section = await prisma.section.create({
    data: {
      workId: parsed.data.workId,
      title: parsed.data.title,
      slug: parsed.data.slug,
      content: parsed.data.content,
      orderIndex,
      published: parsed.data.published ?? false,
    },
  });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "CREATE_SECTION",
      target: `Section ${section.id}`,
      details: `Created "${section.title}" for work ${section.workId}`,
    },
  });

  return NextResponse.json(section, { status: 201 });
}
