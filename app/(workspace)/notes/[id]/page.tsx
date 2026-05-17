"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import { useNote } from "@/lib/hooks/use-note";
import NoteEditor from "@/components/editor/NoteEditor";
import AIPanel from "@/components/editor/AIPanel";
import TagBadge from "@/components/notes/TagBadge";
import {
  ArrowLeft,
  Wand2,
  Share2,
  Archive,
  Loader2,
  Check,
  Cloud,
} from "lucide-react";
import { toast } from "sonner";

export default function NoteEditorPage() {
  const params = useParams();
  const router = useRouter();
  const noteId = params.id as string;
  const { note, isLoading, saveStatus, debouncedSave, saveNote } =
    useNote(noteId);

  const [showAI, setShowAI] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const handleContentChange = useCallback(
    (content: string) => {
      debouncedSave({ content });
    },
    [debouncedSave]
  );

  const handleTitleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      debouncedSave({ title: e.target.value });
    },
    [debouncedSave]
  );

  const handleAddTag = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && tagInput.trim()) {
        e.preventDefault();
        const newTag = tagInput.trim().toLowerCase();
        if (note && !note.tags.includes(newTag)) {
          saveNote({ tags: [...note.tags, newTag] });
        }
        setTagInput("");
      }
    },
    [tagInput, note, saveNote]
  );

  const handleRemoveTag = useCallback(
    (tag: string) => {
      if (note) {
        saveNote({ tags: note.tags.filter((t) => t !== tag) });
      }
    },
    [note, saveNote]
  );

  const handleShare = useCallback(async () => {
    try {
      const res = await fetch(`/api/notes/${noteId}/share`, {
        method: "POST",
      });
      const json = await res.json();
      if (json.data?.shareUrl) {
        await navigator.clipboard.writeText(json.data.shareUrl);
        toast.success("Share link copied to clipboard! 🔗");
      } else {
        toast.error("Failed to generate share link");
      }
    } catch {
      toast.error("Failed to share note");
    }
  }, [noteId]);

  const handleArchive = useCallback(async () => {
    try {
      await fetch(`/api/notes/${noteId}`, { method: "DELETE" });
      toast.success("Note archived");
      router.push("/notes");
    } catch {
      toast.error("Failed to archive note");
    }
  }, [noteId, router]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        e.preventDefault();
        setShowAI(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isLoading || !note) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2
          size={32}
          className="animate-spin"
          style={{ color: "var(--color-accent)" }}
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-[calc(100vh-3.5rem)] -m-6"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Main editor area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top toolbar */}
        <div
          className="flex items-center justify-between px-4 py-2 border-b shrink-0"
          style={{
            borderColor: "var(--color-border)",
            background: "var(--color-surface)",
          }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/notes")}
              className="w-8 h-8 rounded-md flex items-center justify-center transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-surface-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <ArrowLeft size={18} />
            </button>

            {/* Save status */}
            <div
              className="flex items-center gap-1.5 text-xs"
              style={{
                color:
                  saveStatus === "saved"
                    ? "var(--color-success)"
                    : "var(--color-text-tertiary)",
              }}
            >
              {saveStatus === "saving" && (
                <>
                  <Cloud size={14} />
                  Saving...
                </>
              )}
              {saveStatus === "saved" && (
                <>
                  <Check size={14} />
                  Saved
                </>
              )}
              {saveStatus === "idle" && (
                <>
                  <Cloud size={14} />
                  Ready
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: showAI
                  ? "var(--color-accent-glow)"
                  : "transparent",
                color: showAI
                  ? "var(--color-accent)"
                  : "var(--color-text-secondary)",
                border: showAI
                  ? "1px solid var(--color-accent)"
                  : "1px solid transparent",
              }}
              onMouseEnter={(e) => {
                if (!showAI)
                  e.currentTarget.style.background =
                    "var(--color-surface-hover)";
              }}
              onMouseLeave={(e) => {
                if (!showAI)
                  e.currentTarget.style.background = "transparent";
              }}
              title="Ctrl+Shift+A"
            >
              <Wand2 size={14} />
              AI
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-surface-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <Share2 size={14} />
              Share
            </button>
            <button
              onClick={handleArchive}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-surface-hover)";
                e.currentTarget.style.color = "var(--color-danger)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
            >
              <Archive size={14} />
              Archive
            </button>
          </div>
        </div>

        {/* Title input */}
        <div className="px-6 pt-6 pb-2">
          <input
            type="text"
            defaultValue={note.title}
            onChange={handleTitleChange}
            placeholder="Untitled Note"
            className="w-full text-3xl font-bold outline-none bg-transparent"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-primary)",
            }}
          />
        </div>

        {/* Tags */}
        <div className="px-6 pb-4 flex items-center gap-2 flex-wrap">
          {note.tags.map((tag) => (
            <TagBadge
              key={tag}
              tag={tag}
              removable
              onRemove={() => handleRemoveTag(tag)}
            />
          ))}
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            placeholder="Add tag..."
            className="text-sm outline-none bg-transparent min-w-[80px]"
            style={{ color: "var(--color-text-tertiary)" }}
          />
        </div>

        {/* Editor */}
        <div className="flex-1 overflow-hidden">
          <NoteEditor
            content={note.content}
            onChange={handleContentChange}
          />
        </div>
      </div>

      {/* AI Panel */}
      <AIPanel
        noteId={noteId}
        isOpen={showAI}
        onClose={() => setShowAI(false)}
        onTitleSuggested={(title) => {
          saveNote({ title });
          toast.success("Title updated!");
        }}
      />
    </div>
  );
}
