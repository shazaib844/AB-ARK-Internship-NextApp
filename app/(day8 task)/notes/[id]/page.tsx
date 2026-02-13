import prisma from "@/lib/(day8 lib)/prisma";
import EditForm from "./NoteData";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const note = await prisma.note.findUnique({
    where: { id },
  });

  if (!note) {
    return <p className="text-center mt-10">Note not found</p>;
  }

  return <EditForm note={note} />;
}
