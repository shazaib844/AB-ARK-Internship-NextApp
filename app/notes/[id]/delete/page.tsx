"use client";

import { useRouter, useParams } from "next/navigation";

export default function DeleteNotePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  async function handleDelete() {
    await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });

    router.push("/notes");
    router.refresh();
  }

  return (
    <main className="max-w-xl mx-auto p-6 text-center">
      <h1 className="text-xl font-semibold mb-6">
        Are you sure you want to delete?
      </h1>

      <button
        onClick={handleDelete}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Delete
      </button>
    </main>
  );
}
