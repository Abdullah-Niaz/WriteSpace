import { z } from "zod";

export const documentSchema = z.object({
  title: z.string().min(1).max(150),
  excerpt: z.string().max(300).optional().default(""),
  contentJSON: z.record(z.any()),
  contentHTML: z.string().min(1),
  coverImage: z.string().url().optional().or(z.literal("")),
  tags: z.array(z.string().trim()).optional().default([]),
  category: z.string().optional().default("General"),
  status: z.enum(["draft", "published", "private"]).optional(),
  wordCount: z.number().optional(),
  readingTime: z.number().optional()
});

export const updateDocumentSchema = documentSchema.partial();
