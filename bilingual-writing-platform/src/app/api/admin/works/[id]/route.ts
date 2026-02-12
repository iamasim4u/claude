import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions, isAdminEmail } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { workSchema } from "@/lib/validations";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return null;
  }
  return session;
}

// GET /api/admin/works/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const work = await prisma.work.findUnique({
    where: { id },
    include: {
      sections: {
        orderBy: { orderIndex: "asc" },
      },
    },
  });

  if (!work) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(work);
}

// PATCH /api/admin/works/[id]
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

  const parsed = workSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  // If slug changed, check uniqueness
  if (parsed.data.slug) {
    const existing = await prisma.work.findFirst({
      where: { slug: parsed.data.slug, NOT: { id } },
    });
    if (existing) {
      return NextResponse.json(
        { error: "A work with this slug already exists" },
        { status: 409 }
      );
    }
  }

  const work = await prisma.work.update({
    where: { id },
    data: {
      ...parsed.data,
      coverImage: parsed.data.coverImage || null,
      description: parsed.data.description || null,
    },
  });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "UPDATE_WORK",
      target: `Work ${work.id}`,
      details: `Updated "${work.title}"`,
    },
  });

  return NextResponse.json(work);
}

// DELETE /api/admin/works/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const work = await prisma.work.findUnique({ where: { id } });
  if (!work) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.work.delete({ where: { id } });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "DELETE_WORK",
      target: `Work ${id}`,
      details: `Deleted "${work.title}"`,
    },
  });

  return NextResponse.json({ success: true });
}
