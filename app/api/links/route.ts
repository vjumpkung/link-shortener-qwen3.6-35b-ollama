import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { createLinkSchema } from "@/lib/validations";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = createLinkSchema.safeParse(body);

  if (!parsed.success) {
    const details: Record<string, string> = {};
    for (const [key, issue] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (issue.length > 0) details[key] = issue[0];
    }
    return NextResponse.json(
      { error: "Validation failed", details },
      { status: 400 },
    );
  }

  const { url, slug } = parsed.data;
  const finalSlug = slug ?? nanoid(7);

  const existing = await prisma.link.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return NextResponse.json({ error: "Slug already taken" }, { status: 409 });
  }

  const link = await prisma.link.create({
    data: { slug: finalSlug, originalUrl: url },
  });

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  return NextResponse.json(
    {
      slug: link.slug,
      shortUrl: `${base}/${link.slug}`,
      originalUrl: link.originalUrl,
    },
    { status: 201 },
  );
}
