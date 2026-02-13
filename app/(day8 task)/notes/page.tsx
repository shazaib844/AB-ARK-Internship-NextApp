import Link from "next/link";
import prisma from "@/lib/(day8 lib)/prisma";
import { NoteCard } from "./components/NoteCard";

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  const notes = await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Notes</h1>
        <Link
          href="/notes/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + New Note
        </Link>
      </div>

      {notes.length === 0 ? (
        <p className="text-center text-gray-500">
          No notes yet. Add new notes.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              editHref={`/notes/${note.id}`}
              deleteHref={`/notes/${note.id}/delete`}
            />
          ))}
        </div>
      )}
    </main>
  );
}
