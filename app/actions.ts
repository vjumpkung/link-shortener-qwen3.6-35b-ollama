"use server";

import { nanoid } from "nanoid";
import { prisma } from "@/lib/prisma";
import { createLinkSchema } from "@/lib/validations";

export type ActionState = {
  success: boolean;
  slug?: string;
  error?: Record<string, string[]>;
};

export async function createLink(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = createLinkSchema.safeParse({
    url: formData.get("url"),
    slug: formData.get("slug") || undefined,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const flat: Record<string, string[]> = {};
    for (const key of Object.keys(fieldErrors)) {
      const vals = (fieldErrors as Record<string, string[]>)[key];
      if (vals.length > 0) flat[key] = vals;
    }
    return { success: false, error: flat };
  }

  const { url, slug } = parsed.data;
  const finalSlug = slug ?? nanoid(7);

  const existing = await prisma.link.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return { success: false, error: { slug: ["That slug is already taken"] } };
  }

  const link = await prisma.link.create({
    data: { slug: finalSlug, originalUrl: url },
  });

  return { success: true, slug: link.slug };
}
