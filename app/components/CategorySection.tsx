"use client";
import { Task, Category } from "../lib/types";
import { CATEGORY_LABELS } from "../lib/tasks";
import TaskCard from "./TaskCard";

interface CategorySectionProps {
  category: Category;
  tasks: Task[];
  completedIds: string[];
  onToggle: (id: string) => void;
}

const CATEGORY_ACCENT: Record<string, string> = {
  foundation: "#8B9D77",
  business: "#D4A574",
  bac: "#7B9EA8",
  learning: "#9B8EA8",
};

export default function CategorySection({ category, tasks, completedIds, onToggle }: CategorySectionProps) {
  const doneCount = tasks.filter((t) => completedIds.includes(t.id)).length;
  const accent = CATEGORY_ACCENT[category] || "#8B9D77";

  return (
    <div className="rounded-lg border border-zinc-800 bg-bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
            {CATEGORY_LABELS[category]}
          </h2>
          {category === "learning" && (
            <span className="text-xs text-zinc-600 font-normal">(plafonat 25%)</span>
          )}
        </div>
        <span className="text-xs font-bold" style={{ color: accent }}>
          {doneCount}/{tasks.length}
        </span>
      </div>

      <div className="p-3 flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            completed={completedIds.includes(task.id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}
