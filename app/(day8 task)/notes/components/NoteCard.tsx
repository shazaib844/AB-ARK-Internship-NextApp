import Link from "next/link";
import { Note } from "@/types/note";

type Props = {
  note: Note;
  editHref: string;
  deleteHref: string;
};

export function NoteCard({ note, editHref, deleteHref }: Props) {
  return (
    <div className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
      <h2 className="font-semibold text-lg mb-2">{note.title}</h2>
      <p className="text-gray-700 mb-2">{note.content}</p>
      <p className="text-xs text-gray-400 mb-3">
        Created at: {new Date(note.createdAt).toLocaleString()}
      </p>
      <div className="flex gap-2">
        <Link
          href={editHref}
          className="text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-50 transition"
        >
          Edit
        </Link>
        <Link
          href={deleteHref}
          className="text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-50 transition"
        >
          Delete
        </Link>
      </div>
    </div>
  );
}
