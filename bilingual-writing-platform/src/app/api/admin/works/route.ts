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

// GET /api/admin/works
export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const works = await prisma.work.findMany({
    include: {
      sections: {
        orderBy: { orderIndex: "asc" },
        select: { id: true, title: true, slug: true, orderIndex: true, published: true },
      },
      _count: { select: { sections: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(works);
}

// POST /api/admin/works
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

  const parsed = workSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.errors[0].message },
      { status: 400 }
    );
  }

  // Check unique slug
  const existing = await prisma.work.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (existing) {
    return NextResponse.json(
      { error: "A work with this slug already exists" },
      { status: 409 }
    );
  }

  const work = await prisma.work.create({
    data: {
      title: parsed.data.title,
      slug: parsed.data.slug,
      type: parsed.data.type,
      language: parsed.data.language,
      description: parsed.data.description || null,
      coverImage: parsed.data.coverImage || null,
      published: parsed.data.published ?? false,
    },
  });

  await prisma.adminActionLog.create({
    data: {
      adminEmail: session.user.email ?? "",
      action: "CREATE_WORK",
      target: `Work ${work.id}`,
      details: `Created "${work.title}"`,
    },
  });

  return NextResponse.json(work, { status: 201 });
}
