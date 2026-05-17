"use client";

import { useAI } from "@/lib/hooks/use-ai";
import {
  Sparkles,
  ListChecks,
  Type,
  Loader2,
  X,
  CheckCircle2,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";

interface AIPanelProps {
  noteId: string;
  isOpen: boolean;
  onClose: () => void;
  onTitleSuggested?: (title: string) => void;
}

export default function AIPanel({
  noteId,
  isOpen,
  onClose,
  onTitleSuggested,
}: AIPanelProps) {
  const { isGenerating, result, error, generate, clearResult } = useAI(noteId);

  const handleGenerate = async (
    action: "summary" | "actions" | "title" | "all"
  ) => {
    const aiResult = await generate(action);
    if (aiResult) {
      toast.success("AI analysis complete ✨");
      if (aiResult.suggested_title && onTitleSuggested) {
        // Don't auto-apply, let user decide
      }
    } else if (error) {
      toast.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="w-[340px] border-l flex flex-col animate-slide-in-right"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 h-14 border-b shrink-0"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="flex items-center gap-2">
          <Wand2 size={18} style={{ color: "var(--color-accent)" }} />
          <span
            className="font-semibold text-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            AI Assistant
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-md flex items-center justify-center transition-colors"
          style={{ color: "var(--color-text-tertiary)" }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-surface-hover)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Action buttons */}
      <div className="p-4 space-y-2 border-b" style={{ borderColor: "var(--color-border)" }}>
        <AIButton
          icon={<Sparkles size={16} />}
          label="Summarize"
          description="Get a concise summary"
          onClick={() => handleGenerate("summary")}
          disabled={isGenerating}
        />
        <AIButton
          icon={<ListChecks size={16} />}
          label="Extract Actions"
          description="Find action items"
          onClick={() => handleGenerate("actions")}
          disabled={isGenerating}
        />
        <AIButton
          icon={<Type size={16} />}
          label="Suggest Title"
          description="Generate a better title"
          onClick={() => handleGenerate("title")}
          disabled={isGenerating}
        />

        <div
          className="pt-2 border-t mt-3"
          style={{ borderColor: "var(--color-border)" }}
        >
          <AIButton
            icon={<Wand2 size={16} />}
            label="Analyze All"
            description="Summary + Actions + Title"
            onClick={() => handleGenerate("all")}
            disabled={isGenerating}
            primary
          />
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto p-4">
        {isGenerating && (
          <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
            <Loader2
              size={28}
              className="animate-spin mb-3"
              style={{ color: "var(--color-accent)" }}
            />
            <p
              className="text-sm"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Analyzing your note...
            </p>
          </div>
        )}

        {error && !isGenerating && (
          <div
            className="p-4 rounded-lg text-sm animate-fade-in"
            style={{
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              color: "var(--color-danger)",
            }}
          >
            {error}
          </div>
        )}

        {result && !isGenerating && (
          <div className="space-y-4 animate-fade-in">
            {result.summary && (
              <ResultSection title="Summary">
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {result.summary}
                </p>
              </ResultSection>
            )}

            {result.action_items && result.action_items.length > 0 && (
              <ResultSection title="Action Items">
                <ul className="space-y-2">
                  {result.action_items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--color-success)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </ResultSection>
            )}

            {result.suggested_title && (
              <ResultSection title="Suggested Title">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {result.suggested_title}
                  </p>
                  {onTitleSuggested && (
                    <button
                      onClick={() =>
                        onTitleSuggested(result.suggested_title!)
                      }
                      className="px-3 py-1 rounded-md text-xs font-medium text-white transition-colors shrink-0"
                      style={{ background: "var(--color-accent)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "var(--color-accent-hover)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                          "var(--color-accent)";
                      }}
                    >
                      Apply
                    </button>
                  )}
                </div>
              </ResultSection>
            )}

            <button
              onClick={clearResult}
              className="w-full py-2 text-xs font-medium rounded-lg transition-colors"
              style={{ color: "var(--color-text-tertiary)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-surface-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              Clear results
            </button>
          </div>
        )}

        {!result && !isGenerating && !error && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Sparkles
              size={32}
              className="mb-3"
              style={{ color: "var(--color-text-tertiary)" }}
            />
            <p
              className="text-sm"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              Click a button above to analyze your note with AI
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function AIButton({
  icon,
  label,
  description,
  onClick,
  disabled,
  primary = false,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  onClick: () => void;
  disabled: boolean;
  primary?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all disabled:opacity-50"
      style={{
        background: primary ? "var(--color-accent-glow)" : "transparent",
        border: primary
          ? "1px solid var(--color-accent)"
          : "1px solid var(--color-border)",
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = primary
            ? "rgba(124, 106, 247, 0.2)"
            : "var(--color-surface-hover)";
          if (!primary)
            e.currentTarget.style.borderColor = "var(--color-border-hover)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = primary
          ? "var(--color-accent-glow)"
          : "transparent";
        if (!primary)
          e.currentTarget.style.borderColor = "var(--color-border)";
      }}
    >
      <div style={{ color: "var(--color-accent)" }}>{icon}</div>
      <div>
        <p
          className="text-sm font-medium"
          style={{
            color: primary
              ? "var(--color-accent)"
              : "var(--color-text-primary)",
          }}
        >
          {label}
        </p>
        <p
          className="text-xs"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          {description}
        </p>
      </div>
    </button>
  );
}

function ResultSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="p-4 rounded-lg border"
      style={{
        background: "var(--color-bg)",
        borderColor: "var(--color-border)",
      }}
    >
      <h4
        className="text-xs font-semibold uppercase tracking-wider mb-2"
        style={{ color: "var(--color-accent)" }}
      >
        {title}
      </h4>
      {children}
    </div>
  );
}
