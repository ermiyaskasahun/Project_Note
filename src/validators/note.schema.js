/**
 * Zod schemas for note create/update request bodies.
 */
const { z } = require("zod");

const noteCreateSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  content: z.string().trim().min(1, "Content is required"),
});

const noteUpdateSchema = z
  .object({
    title: z.string().trim().min(1).max(200).optional(),
    content: z.string().trim().min(1).optional(),
  })
  .refine((data) => data.title !== undefined || data.content !== undefined, {
    message: "Provide at least one field: title or content",
  });

module.exports = { noteCreateSchema, noteUpdateSchema };
