"use server";

import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { createLinkSchema } from "@/lib/validations";

export type ActionState =
  | { success: true; slug: string }
  | { error: Record<string, string[]> };

export async function createLink(
  _prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const parsed = createLinkSchema.safeParse({
    url: formData.get("url"),
    slug: formData.get("slug") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const { url, slug } = parsed.data;
  const finalSlug = slug ?? nanoid(7);

  const existing = await prisma.link.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return { error: { slug: ["That slug is already taken"] } };
  }

  const link = await prisma.link.create({
    data: { slug: finalSlug, originalUrl: url },
  });

  return { success: true, slug: link.slug };
}
