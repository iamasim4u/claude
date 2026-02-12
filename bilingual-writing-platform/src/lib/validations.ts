import { z } from "zod";

export const commentSchema = z.object({
  content: z
    .string()
    .min(5, "Comment must be at least 5 characters")
    .max(1000, "Comment must be less than 1000 characters")
    .trim(),
  sectionId: z.string().min(1),
});

export const commentEditSchema = z.object({
  content: z
    .string()
    .min(5, "Comment must be at least 5 characters")
    .max(1000, "Comment must be less than 1000 characters")
    .trim(),
});

export const reportSchema = z.object({
  reason: z
    .string()
    .min(5, "Reason must be at least 5 characters")
    .max(500, "Reason must be less than 500 characters")
    .trim(),
});

export const workSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase with hyphens"),
  type: z.enum(["poem", "short_story", "article", "novel"]),
  language: z.enum(["en", "ar"]),
  description: z.string().max(2000).optional().nullable(),
  coverImage: z.string().url().optional().nullable().or(z.literal("")),
  published: z.boolean().optional(),
});

export const sectionSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(200)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase with hyphens"),
  content: z.string().min(1, "Content is required"),
  orderIndex: z.number().int().min(0).optional(),
  published: z.boolean().optional(),
  workId: z.string().min(1).optional(),
});
