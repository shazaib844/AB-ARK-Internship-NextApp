import Link from "next/link";

async function getNotes() {
  const res = await fetch("http://localhost:3000/api/notes", {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch notes");

  return res.json();
}

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Notes</h1>
        <Link
          href="/notes/new"
          className="bg-black text-white px-4 py-2 rounded"
        >
          + New Note
        </Link>
      </div>

      <div className="space-y-4">
        {notes.map((note: any) => (
          <div
            key={note.id}
            className="border p-4 rounded shadow-sm"
          >
            <h2 className="font-semibold">{note.title}</h2>
            <p className="text-gray-600">{note.content}</p>

            <div className="mt-3 flex gap-3">
              <Link
                href={`/notes/${note.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <Link
                href={`/notes/${note.id}/delete`}
                className="text-red-600"
              >
                Delete
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
