import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";
import { z } from "zod";

const createNoteSchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

/** GET /api/notes — List notes for authenticated user */
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const tags = searchParams.get("tags")?.split(",").filter(Boolean) || [];
    const sort = searchParams.get("sort") || "updatedAt";
    const archived = searchParams.get("archived") === "true";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");

    const where = {
      userId: user.userId,
      isArchived: archived,
      ...(search && {
        OR: [
          { title: { contains: search, mode: "insensitive" as const } },
          { content: { contains: search, mode: "insensitive" as const } },
        ],
      }),
      ...(tags.length > 0 && {
        tags: { hasSome: tags },
      }),
    };

    const [notes, total] = await Promise.all([
      prisma.note.findMany({
        where,
        orderBy: {
          [sort === "createdAt" ? "createdAt" : "updatedAt"]: "desc",
        },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.note.count({ where }),
    ]);

    return apiResponse({
      notes,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}

/** POST /api/notes — Create a new note */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }

    const body = await request.json();
    const parsed = createNoteSchema.safeParse(body);

    if (!parsed.success) {
      return apiResponse(null, parsed.error.issues[0].message, "", 400);
    }

    const note = await prisma.note.create({
      data: {
        title: parsed.data.title || "Untitled Note",
        content: parsed.data.content || "",
        tags: parsed.data.tags || [],
        userId: user.userId,
      },
    });

    return apiResponse(note, null, "Note created", 201);
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
