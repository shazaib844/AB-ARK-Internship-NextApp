import { z } from "zod";

// Validation schema for Note
export const noteSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
});

export type NoteInput = z.infer<typeof noteSchema>;
