import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiResponse } from "@/lib/utils";

/** GET /api/shared/[shareId] — Get a publicly shared note (no auth required) */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ shareId: string }> }
) {
  try {
    const { shareId } = await params;

    const note = await prisma.note.findUnique({
      where: { shareId },
      include: {
        user: {
          select: { name: true },
        },
      },
    });

    if (!note || !note.isPublic) {
      return apiResponse(null, "Note not found", "", 404);
    }

    return apiResponse({
      id: note.id,
      title: note.title,
      content: note.content,
      tags: note.tags,
      aiSummary: note.aiSummary,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      author: note.user.name,
    });
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
