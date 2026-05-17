"use client";

import { useCallback } from "react";
import { useNotesStore, type Note } from "@/lib/stores/notes-store";

/** Hook to manage notes list */
export function useNotes() {
  const store = useNotesStore();

  const fetchNotes = useCallback(async () => {
    try {
      store.setLoading(true);
      const params = new URLSearchParams();
      if (store.searchQuery) params.set("search", store.searchQuery);
      if (store.selectedTags.length > 0)
        params.set("tags", store.selectedTags.join(","));
      params.set("sort", store.sortBy);
      params.set("archived", String(store.showArchived));

      const res = await fetch(`/api/notes?${params}`);
      const json = await res.json();
      if (json.data?.notes) {
        store.setNotes(json.data.notes);
      }
    } catch {
      store.setLoading(false);
    }
  }, [store]);

  const createNote = async (): Promise<Note | null> => {
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      const json = await res.json();
      if (json.data) {
        store.addNote(json.data);
        return json.data;
      }
      return null;
    } catch {
      return null;
    }
  };

  const archiveNote = async (id: string) => {
    try {
      await fetch(`/api/notes/${id}`, { method: "DELETE" });
      store.removeNote(id);
    } catch {
      // silently fail
    }
  };

  return {
    ...store,
    fetchNotes,
    createNote,
    archiveNote,
  };
}
