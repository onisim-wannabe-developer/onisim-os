"use client";
import { AlertTriangle } from "lucide-react";
import { computeDayXP } from "../lib/gameLogic";

interface LearningWarningProps {
  completedIds: string[];
}

export default function LearningWarning({ completedIds }: LearningWarningProps) {
  const { totalXP, learningXP } = computeDayXP(completedIds);
  if (totalXP === 0) return null;
  const pct = (learningXP / totalXP) * 100;
  if (pct <= 25) return null;

  return (
    <div className="flex items-center gap-2 px-4 py-2 mx-4 rounded-md text-sm font-bold bg-red-950/40 border border-red-800 text-red-400">
      <AlertTriangle size={16} />
      <span>Prea multă învățare, nu destulă execuție ({Math.round(pct)}% din XP e din Învățare)</span>
    </div>
  );
}
