"use client";

import { useState } from "react";

interface AIResult {
  summary?: string;
  action_items?: string[];
  suggested_title?: string;
}

/** Hook to manage AI interactions for a note */
export function useAI(noteId: string) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<AIResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generate = async (
    action: "summary" | "actions" | "title" | "all"
  ): Promise<AIResult | null> => {
    try {
      setIsGenerating(true);
      setError(null);

      const res = await fetch(`/api/notes/${noteId}/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      const json = await res.json();
      if (json.error) {
        setError(json.error);
        return null;
      }

      const aiResult: AIResult = {
        summary: json.data.summary,
        action_items: json.data.action_items,
        suggested_title: json.data.suggested_title,
      };

      setResult(aiResult);
      return aiResult;
    } catch {
      setError("AI generation failed. Please try again.");
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const clearResult = () => {
    setResult(null);
    setError(null);
  };

  return { isGenerating, result, error, generate, clearResult };
}
