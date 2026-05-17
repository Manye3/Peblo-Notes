"use client";

import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export default function TopBar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
      html.classList.remove("light");
      document.body.style.background = "var(--color-bg)";
      document.body.style.color = "var(--color-text-primary)";
    } else {
      html.classList.remove("dark");
      html.classList.add("light");
      document.body.style.background = "var(--color-bg-light)";
      document.body.style.color = "var(--color-text-primary-light)";
    }
  }, [isDark]);

  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Dashboard";
    if (pathname === "/notes") return "Notes";
    if (pathname.startsWith("/notes/")) return "Note Editor";
    return "Peblo Notes";
  };

  return (
    <header
      className="h-14 border-b flex items-center justify-between px-6"
      style={{
        background: isDark ? "var(--color-surface)" : "var(--color-surface-light)",
        borderColor: isDark ? "var(--color-border)" : "var(--color-border-light)",
      }}
    >
      <h1
        className="text-lg font-semibold"
        style={{
          fontFamily: "var(--font-display)",
          color: isDark ? "var(--color-text-primary)" : "var(--color-text-primary-light)",
        }}
      >
        {getPageTitle()}
      </h1>

      <button
        onClick={() => setIsDark(!isDark)}
        className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
        style={{
          background: "transparent",
          color: isDark ? "var(--color-text-secondary)" : "var(--color-text-secondary-light)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = isDark
            ? "var(--color-surface-hover)"
            : "var(--color-surface-hover-light)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
        }}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </header>
  );
}
