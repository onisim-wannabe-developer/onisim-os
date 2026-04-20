"use client";
import { Check } from "lucide-react";
import { Task } from "../lib/types";

interface TaskCardProps {
  task: Task;
  completed: boolean;
  onToggle: (id: string) => void;
}

export default function TaskCard({ task, completed, onToggle }: TaskCardProps) {
  return (
    <button
      onClick={() => onToggle(task.id)}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-md border text-left transition-all duration-150 ${
        completed
          ? "border-accent-olive/60 bg-accent-olive/10"
          : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900"
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div
          className={`flex-shrink-0 w-5 h-5 rounded border flex items-center justify-center transition-all ${
            completed
              ? "border-accent-olive bg-accent-olive/80"
              : "border-zinc-700 bg-transparent"
          }`}
        >
          {completed && <Check size={12} className="text-black font-bold" strokeWidth={3} />}
        </div>
        <span
          className={`text-sm font-medium truncate ${
            completed ? "text-zinc-400 line-through" : "text-zinc-200"
          }`}
        >
          {task.label}
        </span>
        {task.isMVD && !completed && (
          <span className="flex-shrink-0 text-xs px-1.5 py-0.5 rounded bg-accent-olive/20 text-accent-olive border border-accent-olive/30 font-medium">
            MVD
          </span>
        )}
      </div>
      <span
        className={`flex-shrink-0 text-xs font-bold ml-3 ${
          completed ? "text-accent-olive" : "text-zinc-500"
        }`}
      >
        +{task.xp} XP
      </span>
    </button>
  );
}
