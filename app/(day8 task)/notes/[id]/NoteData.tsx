"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateNote } from "../action";
import { Note } from "@/types/note";

type Props = {
  note: Note;
};

export default function EditForm({ note }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await updateNote(note.id, { title, content });

    if (!result.success) {
      setError(result.error);
      return;
    }

    router.push("/notes");
  };

  return (
    <main className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Edit Note</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 bg-white p-6 rounded shadow-sm"
      >
        {error && <p className="text-red-600">{error}</p>}

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border px-3 py-2 rounded"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border px-3 py-2 rounded"
          rows={5}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Update
        </button>
      </form>
    </main>
  );
}
