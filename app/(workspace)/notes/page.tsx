"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useNotes } from "@/lib/hooks/use-notes";
import NoteList from "@/components/notes/NoteList";
import SearchBar from "@/components/notes/SearchBar";
import TagBadge from "@/components/notes/TagBadge";
import {
  Plus,
  SortAsc,
  SortDesc,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import confetti from "canvas-confetti";
import { Suspense } from "react";

function NotesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isArchived = searchParams.get("archived") === "true";

  const {
    notes,
    isLoading,
    searchQuery,
    selectedTags,
    sortBy,
    setSearchQuery,
    setSelectedTags,
    setSortBy,
    setShowArchived,
    fetchNotes,
    createNote,
  } = useNotes();

  const [showSortMenu, setShowSortMenu] = useState(false);
  const [allTags, setAllTags] = useState<string[]>([]);

  useEffect(() => {
    setShowArchived(isArchived);
  }, [isArchived, setShowArchived]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes, searchQuery, selectedTags, sortBy, isArchived]);

  // Extract all unique tags from notes
  useEffect(() => {
    const tags = new Set<string>();
    notes.forEach((note) => note.tags.forEach((t) => tags.add(t)));
    setAllTags(Array.from(tags));
  }, [notes]);

  const handleCreateNote = useCallback(async () => {
    const note = await createNote();
    if (note) {
      toast.success("Note created!");
      // Check if this is the first note (confetti!)
      if (notes.length === 0) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#7c6af7", "#6b5ce7", "#22c55e", "#f59e0b", "#e879f9"],
        });
        toast("🎉 Your first note! You're on your way!", { duration: 4000 });
      }
      router.push(`/notes/${note.id}`);
    } else {
      toast.error("Failed to create note");
    }
  }, [createNote, notes.length, router]);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
    },
    [setSearchQuery]
  );

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-2xl font-bold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {isArchived ? "Archived Notes" : "My Notes"}
        </h2>
        {!isArchived && (
          <button
            onClick={handleCreateNote}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all"
            style={{ background: "var(--color-accent)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-accent-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--color-accent)";
            }}
          >
            <Plus size={18} />
            New Note
          </button>
        )}
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="relative">
          <button
            onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap"
            style={{
              background: "var(--color-surface)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-secondary)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
            }}
          >
            {sortBy === "updatedAt" ? (
              <SortDesc size={16} />
            ) : (
              <SortAsc size={16} />
            )}
            {sortBy === "updatedAt" ? "Recently Edited" : "Newest First"}
            <ChevronDown size={14} />
          </button>
          {showSortMenu && (
            <div
              className="absolute right-0 top-full mt-1 w-48 rounded-lg border shadow-lg z-10 py-1"
              style={{
                background: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            >
              <button
                onClick={() => {
                  setSortBy("updatedAt");
                  setShowSortMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm transition-colors"
                style={{
                  color:
                    sortBy === "updatedAt"
                      ? "var(--color-accent)"
                      : "var(--color-text-secondary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "var(--color-surface-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                Recently Edited
              </button>
              <button
                onClick={() => {
                  setSortBy("createdAt");
                  setShowSortMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm transition-colors"
                style={{
                  color:
                    sortBy === "createdAt"
                      ? "var(--color-accent)"
                      : "var(--color-text-secondary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background =
                    "var(--color-surface-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                Newest First
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tag filters */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button key={tag} onClick={() => toggleTag(tag)}>
              <TagBadge
                tag={tag}
                size={selectedTags.includes(tag) ? "md" : "sm"}
              />
            </button>
          ))}
          {selectedTags.length > 0 && (
            <button
              onClick={() => setSelectedTags([])}
              className="text-xs px-3 py-1 rounded-full transition-colors"
              style={{ color: "var(--color-text-tertiary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--color-text-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--color-text-tertiary)";
              }}
            >
              Clear all
            </button>
          )}
        </div>
      )}

      {/* Notes grid */}
      <NoteList
        notes={notes}
        isLoading={isLoading}
        onCreateNote={handleCreateNote}
      />
    </div>
  );
}

export default function NotesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NotesContent />
    </Suspense>
  );
}
