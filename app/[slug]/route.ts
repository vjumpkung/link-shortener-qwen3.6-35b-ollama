import { after } from "next/navigation";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "edge";

export async function GET(
  _req: Request,
  { params }: { params: { slug: string } },
) {
  const link = await prisma.link.findUnique({
    where: { slug: params.slug },
  });

  if (!link) {
    return NextResponse.redirect(new URL("/not-found", _req.url));
  }

  after(async () => {
    await prisma.link.update({
      where: { id: link.id },
      data: { clicks: { increment: 1 } },
    });
  });

  return NextResponse.redirect(link.originalUrl, { status: 301 });
}
