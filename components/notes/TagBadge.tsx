"use client";

import { stringToColor, stringToBgColor } from "@/lib/utils";
import { X } from "lucide-react";

interface TagBadgeProps {
  tag: string;
  removable?: boolean;
  onRemove?: () => void;
  size?: "sm" | "md";
}

export default function TagBadge({
  tag,
  removable = false,
  onRemove,
  size = "sm",
}: TagBadgeProps) {
  const color = stringToColor(tag);
  const bgColor = stringToBgColor(tag);

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
      style={{
        background: bgColor,
        color: color,
        border: `1px solid ${color}33`,
      }}
    >
      {tag}
      {removable && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 hover:opacity-70 transition-opacity"
        >
          <X size={size === "sm" ? 12 : 14} />
        </button>
      )}
    </span>
  );
}
