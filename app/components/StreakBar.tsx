"use client";
import { Flame } from "lucide-react";
import { StreakData } from "../lib/types";

interface StreakBarProps {
  streaks: StreakData;
}

function StreakBadge({ label, count }: { label: string; count: number }) {
  const active = count > 0;
  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-sm font-medium ${
        active
          ? "border-orange-800 bg-orange-950/40 text-orange-400"
          : "border-zinc-800 bg-zinc-900 text-zinc-600"
      }`}
    >
      <Flame size={14} className={active ? "text-orange-400" : "text-zinc-700"} />
      <span className="text-xs text-zinc-400">{label}</span>
      <span className={`text-sm font-bold ${active ? "text-orange-300" : "text-zinc-600"}`}>
        {count}
      </span>
    </div>
  );
}

export default function StreakBar({ streaks }: StreakBarProps) {
  return (
    <div className="flex gap-2 px-4 pb-3 flex-wrap">
      <StreakBadge label="Rugăciune" count={streaks.prayer} />
      <StreakBadge label="Biblie" count={streaks.bible} />
      <StreakBadge label="Sport" count={streaks.sport} />
    </div>
  );
}
