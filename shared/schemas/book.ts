import { z } from "zod";

export const bookFormatSchema = z.enum(["ebook", "paperback", "hardcover"]);
export const bookStatusSchema = z.enum([
  "available",
  "borrowed",
  "reserved",
  "lost",
]);

export const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  isbn: z.string().min(10).max(20).optional().nullable(),
  category: z.string().min(1, "Category is required"),
  language: z.string().min(1, "Language is required"),
  publisher: z.string().optional().nullable(),
  publishYear: z.number().int().min(0).max(3000),
  pages: z.number().int().min(1).max(20000).optional().nullable(),
  format: bookFormatSchema,
  tags: z.array(z.string()).default([]),
  description: z.string().optional().nullable(),
  coverImage: z.string().url().optional().nullable(),
  status: bookStatusSchema,
  rating: z.number().min(1).max(5).optional().nullable(),
  notes: z.string().optional().nullable(),
});

export const bookUpdateSchema = bookSchema.partial();

export const bookFilterSchema = z.object({
  query: z.string().optional(),
  status: bookStatusSchema.optional(),
  category: z.string().optional(),
  language: z.string().optional(),
  minRating: z.number().min(1).max(5).optional(),
  maxRating: z.number().min(1).max(5).optional(),
  minYear: z.number().int().min(0).max(3000).optional(),
  maxYear: z.number().int().min(0).max(3000).optional(),
  sort: z
    .enum(["title", "publishYear", "createdAt", "rating"])
    .optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

export type BookInput = z.infer<typeof bookSchema>;
export type BookUpdateInput = z.infer<typeof bookUpdateSchema>;
