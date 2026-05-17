import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";

/** POST /api/notes/[id]/share — Generate a public share link */
export async function POST(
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
    const note = await prisma.note.findFirst({
      where: { id, userId: user.userId },
    });

    if (!note) {
      return apiResponse(null, "Note not found", "", 404);
    }

    // Set note as public
    const updatedNote = await prisma.note.update({
      where: { id },
      data: { isPublic: true },
    });

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const shareUrl = `${baseUrl}/shared/${updatedNote.shareId}`;

    return apiResponse({ shareUrl, shareId: updatedNote.shareId });
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
