"use client";

import { useRouter, useParams } from "next/navigation";
import { deleteNote } from "../../action";
import { useState } from "react";

export default function DeletePage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);

    const result = await deleteNote(params.id as string);

    if (result.success) {
      router.push("/notes");
    }
  };

  return (
    <main className="max-w-md mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold mb-6">
        Are you sure you want to delete?
      </h1>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Deleting..." : "Yes, Delete"}
        </button>

        <button
          onClick={() => router.back()}
          className="border px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </main>
  );
}
