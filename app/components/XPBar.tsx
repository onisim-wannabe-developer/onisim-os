"use client";
import { getLevel, getLevelProgress } from "../lib/gameLogic";

interface XPBarProps {
  totalXP: number;
}

const LEVEL_COLORS: Record<string, string> = {
  Ucenic: "#8B9D77",
  Practician: "#D4A574",
  Operator: "#7B9EA8",
  Strateg: "#9B7FA8",
  Comandant: "#D4A574",
};

export default function XPBar({ totalXP }: XPBarProps) {
  const level = getLevel(totalXP);
  const { current, min, max } = getLevelProgress(totalXP);
  const isMax = level === "Comandant" && totalXP >= 15000;
  const pct = isMax ? 100 : Math.min(100, (current / (max - min)) * 100);
  const color = LEVEL_COLORS[level] || "#8B9D77";

  return (
    <div className="w-full px-4 pt-4 pb-2">
      <div className="flex justify-between items-baseline mb-1">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
            {level}
          </span>
          <span className="text-xs text-zinc-500">Nivel</span>
        </div>
        <div className="text-right">
          <span className="text-sm font-bold text-zinc-200">{totalXP.toLocaleString()} XP</span>
          {!isMax && (
            <span className="text-xs text-zinc-500 ml-2">
              / {max.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>

      {!isMax && (
        <div className="flex justify-between text-xs text-zinc-600 mt-1">
          <span>{min.toLocaleString()}</span>
          <span>{max.toLocaleString()}</span>
        </div>
      )}
    </div>
  );
}
