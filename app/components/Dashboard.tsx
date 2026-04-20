"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Download, Upload, Moon, BarChart2 } from "lucide-react";
import { AppState } from "../lib/types";
import { TASKS, CATEGORY_ORDER } from "../lib/tasks";
import { loadState, saveState, exportJSON, importJSON } from "../lib/storage";
import { toggleTask, endDay, computeDayXP } from "../lib/gameLogic";
import XPBar from "./XPBar";
import StreakBar from "./StreakBar";
import MVDBadge from "./MVDBadge";
import LearningWarning from "./LearningWarning";
import CategorySection from "./CategorySection";

export default function Dashboard() {
  const [state, setState] = useState<AppState | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const s = loadState();
    setState(s);
  }, []);

  function update(newState: AppState) {
    setState(newState);
    saveState(newState);
  }

  function handleToggle(taskId: string) {
    if (!state) return;
    update(toggleTask(state, taskId));
  }

  function handleEndDay() {
    if (!state) return;
    if (confirm("Închizi ziua? Snapshot-ul va fi salvat.")) {
      update(endDay(state));
    }
  }

  function handleExport() {
    if (!state) return;
    exportJSON(state);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    importJSON(file, (newState) => setState(newState));
    e.target.value = "";
  }

  if (!state) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-zinc-600 text-sm">Se încarcă...</div>
      </div>
    );
  }

  const today = state.today;
  const { cappedTotal, learningXP, totalXP: rawTotal } = computeDayXP(today.completedTaskIds);
  const now = new Date();
  const dateStr = now.toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="min-h-screen bg-bg-primary text-zinc-100 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-bg-primary/95 backdrop-blur border-b border-zinc-800">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <h1 className="text-base font-bold tracking-tight text-zinc-100">Onisim OS</h1>
              <p className="text-xs text-zinc-500 capitalize">{dateStr}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/weekly"
                className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200 px-2 py-1.5 rounded border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <BarChart2 size={13} />
                <span className="hidden sm:inline">Săptămânal</span>
              </Link>
              <Link
                href="/history"
                className="text-xs text-zinc-400 hover:text-zinc-200 px-2 py-1.5 rounded border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                Istoric
              </Link>
            </div>
          </div>

          <XPBar totalXP={state.totalLifetimeXP} />
          <StreakBar streaks={state.streaks} />
        </div>
      </header>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 pb-24 pt-4 space-y-3">
        {/* Status badges */}
        <div className="space-y-2">
          <MVDBadge isMVDComplete={today.isMVDComplete} />
          <LearningWarning completedIds={today.completedTaskIds} />
        </div>

        {/* XP today summary */}
        <div className="flex gap-3 text-xs">
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2">
            <div className="text-zinc-500 mb-0.5">XP Astăzi</div>
            <div className="text-zinc-100 font-bold text-base">{cappedTotal} XP</div>
          </div>
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2">
            <div className="text-zinc-500 mb-0.5">Execuție</div>
            <div className="font-bold text-base" style={{ color: "#D4A574" }}>
              {rawTotal > 0 ? Math.round(((rawTotal - learningXP) / rawTotal) * 100) : 0}%
            </div>
          </div>
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2">
            <div className="text-zinc-500 mb-0.5">Învățare</div>
            <div
              className="font-bold text-base"
              style={{ color: rawTotal > 0 && learningXP / rawTotal > 0.25 ? "#C74B50" : "#8B9D77" }}
            >
              {rawTotal > 0 ? Math.round((learningXP / rawTotal) * 100) : 0}%
            </div>
          </div>
        </div>

        {/* Task categories */}
        {CATEGORY_ORDER.map((cat) => {
          const catTasks = TASKS.filter((t) => t.category === cat);
          return (
            <CategorySection
              key={cat}
              category={cat as "foundation" | "business" | "bac" | "learning"}
              tasks={catTasks}
              completedIds={today.completedTaskIds}
              onToggle={handleToggle}
            />
          );
        })}
      </main>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary/95 backdrop-blur border-t border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-2">
          <button
            onClick={handleEndDay}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium transition-colors border border-zinc-700"
          >
            <Moon size={14} />
            End Day
          </button>
          <div className="flex-1" />
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs transition-colors"
          >
            <Download size={13} />
            Export
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-xs transition-colors"
          >
            <Upload size={13} />
            Import
          </button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
      </div>
    </div>
  );
}
