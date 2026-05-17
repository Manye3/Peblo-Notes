import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateAIContent } from "@/lib/ai";
import { apiResponse } from "@/lib/utils";
import { z } from "zod";

const aiSchema = z.object({
  action: z.enum(["summary", "actions", "title", "all"]),
});

/** POST /api/notes/[id]/ai — Generate AI content for a note */
export async function POST(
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
    const parsed = aiSchema.safeParse(body);

    if (!parsed.success) {
      return apiResponse(null, parsed.error.issues[0].message, "", 400);
    }

    // Verify ownership and get note
    const note = await prisma.note.findFirst({
      where: { id, userId: user.userId },
    });

    if (!note) {
      return apiResponse(null, "Note not found", "", 404);
    }

    if (!note.content || note.content.trim().length === 0) {
      return apiResponse(null, "Note content is empty", "", 400);
    }

    // Generate AI content
    const result = await generateAIContent(
      note.title,
      note.content,
      parsed.data.action
    );

    // Update note with AI results
    const updateData: Record<string, unknown> = {
      aiUsedCount: { increment: 1 },
    };

    if (result.summary) {
      updateData.aiSummary = result.summary;
    }
    if (result.action_items) {
      updateData.aiActions = result.action_items;
    }

    const updatedNote = await prisma.note.update({
      where: { id },
      data: updateData,
    });

    return apiResponse({
      ...result,
      note: updatedNote,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "AI generation failed";
    return apiResponse(null, message, "", 500);
  }
}
