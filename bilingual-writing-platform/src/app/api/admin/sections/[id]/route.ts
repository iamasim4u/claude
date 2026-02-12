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

// GET /api/admin/sections/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const section = await prisma.section.findUnique({
    where: { id },
    include: { work: { select: { id: true, title: true, slug: true } } },
  });

  if (!section) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(section);
}

// PATCH /api/admin/sections/[id]
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = sectionSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  const section = await prisma.section.update({
    where: { id },
    data: parsed.data,
  });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "UPDATE_SECTION",
      target: `Section ${section.id}`,
      details: `Updated "${section.title}"`,
    },
  });

  return NextResponse.json(section);
}

// DELETE /api/admin/sections/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const section = await prisma.section.findUnique({ where: { id } });
  if (!section) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.section.delete({ where: { id } });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "DELETE_SECTION",
      target: `Section ${id}`,
      details: `Deleted "${section.title}" from work ${section.workId}`,
    },
  });

  return NextResponse.json({ success: true });
}
