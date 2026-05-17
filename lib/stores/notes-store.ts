import { create } from "zustand";

interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isArchived: boolean;
  isPublic: boolean;
  shareId: string | null;
  aiSummary: string | null;
  aiActions: string[];
  aiUsedCount: number;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

interface NotesState {
  notes: Note[];
  currentNote: Note | null;
  isLoading: boolean;
  searchQuery: string;
  selectedTags: string[];
  sortBy: "updatedAt" | "createdAt";
  showArchived: boolean;
  setNotes: (notes: Note[]) => void;
  setCurrentNote: (note: Note | null) => void;
  setLoading: (loading: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedTags: (tags: string[]) => void;
  setSortBy: (sort: "updatedAt" | "createdAt") => void;
  setShowArchived: (show: boolean) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  removeNote: (id: string) => void;
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  currentNote: null,
  isLoading: true,
  searchQuery: "",
  selectedTags: [],
  sortBy: "updatedAt",
  showArchived: false,
  setNotes: (notes) => set({ notes, isLoading: false }),
  setCurrentNote: (currentNote) => set({ currentNote }),
  setLoading: (isLoading) => set({ isLoading }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedTags: (selectedTags) => set({ selectedTags }),
  setSortBy: (sortBy) => set({ sortBy }),
  setShowArchived: (showArchived) => set({ showArchived }),
  addNote: (note) =>
    set((state) => ({ notes: [note, ...state.notes] })),
  updateNote: (id, updates) =>
    set((state) => ({
      notes: state.notes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
      currentNote:
        state.currentNote?.id === id
          ? { ...state.currentNote, ...updates }
          : state.currentNote,
    })),
  removeNote: (id) =>
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
    })),
}));

export type { Note };
