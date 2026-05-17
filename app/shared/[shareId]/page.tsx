"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import TagBadge from "@/components/notes/TagBadge";
import { Sparkles, Calendar, User, Loader2 } from "lucide-react";

interface SharedNote {
  id: string;
  title: string;
  content: string;
  tags: string[];
  aiSummary: string | null;
  createdAt: string;
  updatedAt: string;
  author: string;
}

export default function SharedNotePage() {
  const params = useParams();
  const shareId = params.shareId as string;
  const [note, setNote] = useState<SharedNote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await fetch(`/api/shared/${shareId}`);
        const json = await res.json();
        if (json.data) {
          setNote(json.data);
        } else {
          setNotFound(true);
        }
      } catch {
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNote();
  }, [shareId]);

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--color-bg)" }}
      >
        <Loader2
          size={32}
          className="animate-spin"
          style={{ color: "var(--color-accent)" }}
        />
      </div>
    );
  }

  if (notFound || !note) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-4"
        style={{ background: "var(--color-bg)" }}
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
          style={{ background: "var(--color-accent-glow)" }}
        >
          <Sparkles size={36} style={{ color: "var(--color-accent)" }} />
        </div>
        <h1
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Note not found
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--color-text-secondary)" }}
        >
          This note may have been removed or isn&apos;t shared publicly.
        </p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-3xl mx-auto px-4 py-12">
        <article className="animate-fade-in">
          {/* Header */}
          <header className="mb-8">
            <h1
              className="text-4xl font-bold mb-4 leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-text-primary)",
              }}
            >
              {note.title}
            </h1>

            <div
              className="flex items-center gap-4 text-sm mb-4"
              style={{ color: "var(--color-text-secondary)" }}
            >
              <span className="flex items-center gap-1.5">
                <User size={14} />
                {note.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {new Date(note.updatedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {note.tags.map((tag) => (
                  <TagBadge key={tag} tag={tag} size="md" />
                ))}
              </div>
            )}
          </header>

          {/* AI Summary */}
          {note.aiSummary && (
            <div
              className="rounded-xl border p-5 mb-8"
              style={{
                background: "var(--color-accent-glow)",
                borderColor: "var(--color-accent)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles
                  size={16}
                  style={{ color: "var(--color-accent)" }}
                />
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-accent)" }}
                >
                  AI Summary
                </span>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {note.aiSummary}
              </p>
            </div>
          )}

          {/* Content */}
          <div
            className="tiptap"
            dangerouslySetInnerHTML={{ __html: note.content }}
          />

          {/* Footer */}
          <footer
            className="mt-16 pt-6 border-t text-center"
            style={{ borderColor: "var(--color-border)" }}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <div
                className="flex items-center justify-center w-6 h-6 rounded-md"
                style={{ background: "var(--color-accent)" }}
              >
                <Sparkles size={12} color="#fff" />
              </div>
              <span
                className="text-sm font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text-secondary)",
                }}
              >
                Powered by Peblo Notes
              </span>
            </div>
            <p
              className="text-xs"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              AI-powered notes workspace
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
