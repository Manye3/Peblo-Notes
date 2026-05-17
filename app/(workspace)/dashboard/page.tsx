"use client";

import { useEffect, useState, useCallback } from "react";
import { FileText, CheckSquare, Archive, Sparkles } from "lucide-react";
import StatsCard from "@/components/dashboard/StatsCard";
import ActivityChart from "@/components/dashboard/ActivityChart";
import TagCloud from "@/components/dashboard/TagCloud";
import NoteCard from "@/components/notes/NoteCard";
import type { Note } from "@/lib/stores/notes-store";
import { getLast7Days } from "@/lib/utils";

interface DashboardData {
  totalNotes: number;
  totalActive: number;
  totalArchived: number;
  aiUsageTotal: number;
  mostUsedTags: { tag: string; count: number }[];
  recentlyEdited: Note[];
  weeklyActivity: { day: string; count: number }[];
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    try {
      // Fetch all notes to compute dashboard metrics
      const [activeRes, archivedRes] = await Promise.all([
        fetch("/api/notes?limit=1000"),
        fetch("/api/notes?archived=true&limit=1000"),
      ]);

      const activeJson = await activeRes.json();
      const archivedJson = await archivedRes.json();

      const activeNotes: Note[] = activeJson.data?.notes || [];
      const archivedNotes: Note[] = archivedJson.data?.notes || [];
      const allNotes = [...activeNotes, ...archivedNotes];

      // Compute stats
      const totalNotes = allNotes.length;
      const totalActive = activeNotes.length;
      const totalArchived = archivedNotes.length;
      const aiUsageTotal = allNotes.reduce((sum, n) => sum + n.aiUsedCount, 0);

      // Compute most used tags
      const tagCounts: Record<string, number> = {};
      allNotes.forEach((note) => {
        note.tags.forEach((tag) => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
      });
      const mostUsedTags = Object.entries(tagCounts)
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Recently edited (top 5)
      const recentlyEdited = [...activeNotes]
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        )
        .slice(0, 5);

      // Weekly activity
      const days = getLast7Days();
      const weeklyActivity = days.map(({ day, date }) => {
        const dayStart = new Date(date);
        dayStart.setHours(0, 0, 0, 0);
        const dayEnd = new Date(date);
        dayEnd.setHours(23, 59, 59, 999);

        const count = allNotes.filter((note) => {
          const updated = new Date(note.updatedAt);
          return updated >= dayStart && updated <= dayEnd;
        }).length;

        return { day, count };
      });

      setData({
        totalNotes,
        totalActive,
        totalArchived,
        aiUsageTotal,
        mostUsedTags,
        recentlyEdited,
        weeklyActivity,
      });
    } catch {
      // silently fail
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (isLoading || !data) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border p-5"
              style={{
                background: "var(--color-surface)",
                borderColor: "var(--color-border)",
              }}
            >
              <div className="skeleton h-4 w-24 mb-3" />
              <div className="skeleton h-8 w-16" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div
            className="rounded-xl border p-5 h-[280px]"
            style={{
              background: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="skeleton h-full w-full" />
          </div>
          <div
            className="rounded-xl border p-5 h-[280px]"
            style={{
              background: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <div className="skeleton h-full w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Notes"
          value={data.totalNotes}
          icon={FileText}
          color="var(--color-accent)"
        />
        <StatsCard
          title="Active Notes"
          value={data.totalActive}
          icon={CheckSquare}
          color="var(--color-success)"
        />
        <StatsCard
          title="Archived"
          value={data.totalArchived}
          icon={Archive}
          color="var(--color-warning)"
        />
        <StatsCard
          title="AI Uses"
          value={data.aiUsageTotal}
          icon={Sparkles}
          color="#e879f9"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ActivityChart data={data.weeklyActivity} />
        <TagCloud tags={data.mostUsedTags} />
      </div>

      {/* Recently edited */}
      {data.recentlyEdited.length > 0 && (
        <div>
          <h3
            className="text-sm font-semibold mb-3"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-primary)",
            }}
          >
            Recently Edited
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.recentlyEdited.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
