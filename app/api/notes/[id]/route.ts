import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = {
  params: { id: string };
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const note = await prisma.note.findUnique({
      where: { id },
    });

    if (!note) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return Response.json(note);
  } catch {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}


export async function PUT(
  req: Request,
  { params }: Params
) {
  const { id } = await params;

  try {
    const body = await req.json();

    const updatedNote = await prisma.note.update({
      where: { id },
      data: {
        title: body.title,
        content: body.content,
      },
    });

    return NextResponse.json(updatedNote);
  } catch {
    return NextResponse.json(
      { error: "Failed to update note" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: Params
) {
  const { id } = await params;

  try {
    await prisma.note.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Note deleted successfully" }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to delete note" },
      { status: 400 }
    );
  }
}
