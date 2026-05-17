"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useNotesStore, type Note } from "@/lib/stores/notes-store";

/** Hook to manage a single note with auto-save */
export function useNote(noteId: string) {
  const { currentNote, setCurrentNote, updateNote } = useNotesStore();
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle"
  );
  const [isLoading, setIsLoading] = useState(true);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchNote = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`/api/notes/${noteId}`);
      const json = await res.json();
      if (json.data) {
        setCurrentNote(json.data);
      }
    } catch {
      // silently fail
    } finally {
      setIsLoading(false);
    }
  }, [noteId, setCurrentNote]);

  useEffect(() => {
    fetchNote();
    return () => {
      setCurrentNote(null);
    };
  }, [fetchNote, setCurrentNote]);

  const saveNote = useCallback(
    async (updates: Partial<Note>) => {
      try {
        setIsSaving(true);
        setSaveStatus("saving");
        const res = await fetch(`/api/notes/${noteId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });
        const json = await res.json();
        if (json.data) {
          updateNote(noteId, json.data);
          setCurrentNote(json.data);
        }
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2000);
      } catch {
        setSaveStatus("idle");
      } finally {
        setIsSaving(false);
      }
    },
    [noteId, updateNote, setCurrentNote]
  );

  /** Auto-save with 800ms debounce */
  const debouncedSave = useCallback(
    (updates: Partial<Note>) => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      setSaveStatus("saving");
      saveTimeoutRef.current = setTimeout(() => {
        saveNote(updates);
      }, 800);
    },
    [saveNote]
  );

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  return {
    note: currentNote,
    isLoading,
    isSaving,
    saveStatus,
    saveNote,
    debouncedSave,
    fetchNote,
  };
}
