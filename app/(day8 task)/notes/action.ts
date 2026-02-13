"use server";

import prisma from "@/lib/(day8 lib)/prisma";
import {
  noteSchema,
  NoteInput,
} from "@/validations/(day8 validation)/note.schema";
import { revalidatePath } from "next/cache";

export async function createNote(data: NoteInput) {
  try {
    const validated = noteSchema.parse(data);

    const note = await prisma.note.create({
      data: {
        title: validated.title,
        content: validated.content,
      },
    });

    // Revalidate /notes page
    revalidatePath("/notes");

    return { success: true, note };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to create note" };
  }
}

export async function updateNote(id: string, data: NoteInput) {
  try {
    const validated = noteSchema.parse(data);

    const note = await prisma.note.update({
      where: { id },
      data: {
        title: validated.title,
        content: validated.content,
      },
    });

    revalidatePath("/notes");

    return { success: true, note };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to update note" };
  }
}

export async function deleteNote(id: string) {
  try {
    await prisma.note.delete({
      where: { id },
    });

    revalidatePath("/notes");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete note" };
  }
}
