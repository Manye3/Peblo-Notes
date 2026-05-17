"use client";

import Link from "next/link";
import type { Note } from "@/lib/stores/notes-store";
import { formatRelativeTime, truncateText, stripHtml } from "@/lib/utils";
import TagBadge from "./TagBadge";
import { Sparkles } from "lucide-react";

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const preview = truncateText(stripHtml(note.content) || "No content yet", 150);

  return (
    <Link href={`/notes/${note.id}`}>
      <div
        className="note-card rounded-xl border p-5 cursor-pointer"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3
            className="font-semibold text-[15px] line-clamp-1"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-primary)",
            }}
          >
            {note.title}
          </h3>
          {note.aiUsedCount > 0 && (
            <Sparkles
              size={14}
              style={{ color: "var(--color-accent)", flexShrink: 0 }}
            />
          )}
        </div>

        <p
          className="text-sm mb-3 line-clamp-2"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {preview}
        </p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {note.tags.slice(0, 3).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
            {note.tags.length > 3 && (
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  color: "var(--color-text-tertiary)",
                  background: "var(--color-bg)",
                }}
              >
                +{note.tags.length - 3}
              </span>
            )}
          </div>
          <span
            className="text-xs shrink-0"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            {formatRelativeTime(note.updatedAt)}
          </span>
        </div>
      </div>
    </Link>
  );
}
