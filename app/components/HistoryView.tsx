"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { AppState, DayState } from "../lib/types";
import { loadState } from "../lib/storage";
import { computeDayXP } from "../lib/gameLogic";

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("ro-RO", { weekday: "short", day: "numeric", month: "short" });
}

export default function HistoryView() {
  const [state, setState] = useState<AppState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const allDays: DayState[] = [state.today, ...state.history].slice(0, 30);

  return (
    <div className="min-h-screen bg-bg-primary text-zinc-100 font-sans">
      <header className="sticky top-0 z-10 bg-bg-primary border-b border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/" className="text-zinc-400 hover:text-zinc-200 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-base font-bold tracking-tight">Istoric 30 de zile</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-2">
        {allDays.length === 0 && (
          <p className="text-zinc-600 text-sm text-center py-12">Niciun istoric înregistrat.</p>
        )}
        {allDays.map((d) => {
          const { cappedTotal, learningXP } = computeDayXP(d.completedTaskIds);
          const execXP = cappedTotal - learningXP;
          const execPct = cappedTotal > 0 ? Math.round((execXP / cappedTotal) * 100) : 0;

          return (
            <div
              key={d.date}
              className="flex items-center gap-3 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg"
            >
              {d.isMVDComplete ? (
                <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
              ) : (
                <XCircle size={16} className="text-red-700 flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-sm text-zinc-300 font-medium capitalize">{formatDate(d.date)}</div>
                <div className="flex gap-3 mt-0.5">
                  <span className="text-xs text-zinc-600">{d.completedTaskIds.length} task-uri</span>
                  <span className="text-xs" style={{ color: execPct >= 75 ? "#8B9D77" : "#C74B50" }}>
                    {execPct}% execuție
                  </span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-zinc-200">{cappedTotal} XP</div>
                {d.endedManually && (
                  <div className="text-xs text-zinc-600">Închis manual</div>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
