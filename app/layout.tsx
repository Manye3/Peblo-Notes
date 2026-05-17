import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peblo Notes — AI-Powered Notes Workspace",
  description:
    "A beautiful, collaborative AI-powered notes workspace. Capture ideas, generate summaries, extract action items, and share your notes with the world.",
  keywords: ["notes", "AI", "productivity", "workspace", "collaboration"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-body)",
            },
          }}
          richColors
        />
      </body>
    </html>
  );
}
