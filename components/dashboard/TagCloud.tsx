"use client";

import { stringToColor, stringToBgColor } from "@/lib/utils";

interface TagCloudProps {
  tags: { tag: string; count: number }[];
}

export default function TagCloud({ tags }: TagCloudProps) {
  if (tags.length === 0) {
    return (
      <div
        className="rounded-xl border p-5"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <h3
          className="text-sm font-semibold mb-4"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-text-primary)",
          }}
        >
          Most Used Tags
        </h3>
        <p
          className="text-sm text-center py-6"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          No tags yet. Add tags to your notes to see them here.
        </p>
      </div>
    );
  }

  const maxCount = Math.max(...tags.map((t) => t.count));

  return (
    <div
      className="rounded-xl border p-5"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <h3
        className="text-sm font-semibold mb-4"
        style={{
          fontFamily: "var(--font-display)",
          color: "var(--color-text-primary)",
        }}
      >
        Most Used Tags
      </h3>
      <div className="flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => {
          const scale = 0.75 + (count / maxCount) * 0.5;
          return (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-transform hover:scale-105"
              style={{
                fontSize: `${scale}rem`,
                background: stringToBgColor(tag),
                color: stringToColor(tag),
                border: `1px solid ${stringToColor(tag)}33`,
              }}
            >
              {tag}
              <span
                className="text-xs opacity-60"
                style={{ fontSize: `${scale * 0.75}rem` }}
              >
                {count}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
