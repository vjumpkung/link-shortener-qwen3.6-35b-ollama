import { after } from 'next/server';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';


export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const link = await prisma.link.findUnique({ where: { slug } });

  if (!link) {
    return NextResponse.redirect(new URL('/not-found', req.url));
  }

  // Increment click count asynchronously — no latency impact on redirect
  after(async () => {
    await prisma.link.update({
      where: { id: link.id },
      data: { clicks: { increment: 1 } },
    });
  });

  return NextResponse.redirect(link.originalUrl, { status: 301 });
}
