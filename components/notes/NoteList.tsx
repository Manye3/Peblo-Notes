"use client";

import type { Note } from "@/lib/stores/notes-store";
import NoteCard from "./NoteCard";
import { FileText } from "lucide-react";

interface NoteListProps {
  notes: Note[];
  isLoading: boolean;
  onCreateNote?: () => void;
}

function SkeletonCard() {
  return (
    <div
      className="rounded-xl border p-5"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="skeleton h-5 w-3/4 mb-3" />
      <div className="skeleton h-4 w-full mb-2" />
      <div className="skeleton h-4 w-2/3 mb-4" />
      <div className="flex gap-2">
        <div className="skeleton h-5 w-14 rounded-full" />
        <div className="skeleton h-5 w-18 rounded-full" />
      </div>
    </div>
  );
}

export default function NoteList({
  notes,
  isLoading,
  onCreateNote,
}: NoteListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: "var(--color-accent-glow)" }}
        >
          <FileText size={36} style={{ color: "var(--color-accent)" }} />
        </div>
        <h3
          className="text-lg font-semibold mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          No notes yet
        </h3>
        <p
          className="text-sm mb-6 text-center max-w-sm"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Create your first note and start capturing your ideas. Our AI will
          help you stay organized.
        </p>
        {onCreateNote && (
          <button
            onClick={onCreateNote}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all"
            style={{ background: "var(--color-accent)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-accent-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-accent)";
            }}
          >
            Create your first note
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note, index) => (
        <div
          key={note.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <NoteCard note={note} />
        </div>
      ))}
    </div>
  );
}
