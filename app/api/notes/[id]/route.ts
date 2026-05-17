import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";
import { z } from "zod";

const updateNoteSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isArchived: z.boolean().optional(),
});

/** GET /api/notes/[id] — Get a single note */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }

    const { id } = await params;

    const note = await prisma.note.findFirst({
      where: { id, userId: user.userId },
    });

    if (!note) {
      return apiResponse(null, "Note not found", "", 404);
    }

    return apiResponse(note);
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}

/** PATCH /api/notes/[id] — Update a note */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }

    const { id } = await params;
    const body = await request.json();
    const parsed = updateNoteSchema.safeParse(body);

    if (!parsed.success) {
      return apiResponse(null, parsed.error.issues[0].message, "", 400);
    }

    // Verify ownership
    const existing = await prisma.note.findFirst({
      where: { id, userId: user.userId },
    });

    if (!existing) {
      return apiResponse(null, "Note not found", "", 404);
    }

    const note = await prisma.note.update({
      where: { id },
      data: parsed.data,
    });

    return apiResponse(note, null, "Note updated");
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}

/** DELETE /api/notes/[id] — Archive (soft delete) a note */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }

    const { id } = await params;

    // Verify ownership
    const existing = await prisma.note.findFirst({
      where: { id, userId: user.userId },
    });

    if (!existing) {
      return apiResponse(null, "Note not found", "", 404);
    }

    const note = await prisma.note.update({
      where: { id },
      data: { isArchived: true },
    });

    return apiResponse(note, null, "Note archived");
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
