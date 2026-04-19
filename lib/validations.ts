import { z } from "zod";

// Reserved slugs that cannot be used for link shortening
const RESERVED_SLUGS = new Set([
  "api", "not-found", "error", "favicon.ico", "robots.txt",
  "_next", "static", "assets", "images", "img", "css",
  "js", "fonts", "media", "uploads", "files", "docs",
  "help", "support", "login", "signup", "register",
  "admin", "dashboard", "settings", "profile", "account",
  "404", "500", "_app", "_document", "manifest.webmanifest",
]);

export const createLinkSchema = z.object({
  url: z
    .string()
    .min(1, "URL is required")
    .url("Please enter a valid URL (include https://)"),
  slug: z
    .string()
    .transform((val) => val.trim())
    .refine(
      (val) =>
        val.length === 0 || /^[a-zA-Z0-9-_]{3,20}$/.test(val),
      { message: "Slug must be 3–20 chars: letters, numbers, - or _" },
    )
    .refine(
      (val) => val.length === 0 || !RESERVED_SLUGS.has(val.toLowerCase()),
      { message: "That slug is not available" },
    )
    .transform((val) => (val.length === 0 ? undefined : val))
    .optional(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;
