"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { AppState, DayState } from "../lib/types";
import { loadState } from "../lib/storage";
import { computeDayXP } from "../lib/gameLogic";

function getLast7Days(state: AppState): DayState[] {
  const all = [state.today, ...state.history];
  const last7: DayState[] = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const found = all.find((s) => s.date === dateStr);
    last7.push(
      found || { date: dateStr, completedTaskIds: [], totalXP: 0, learningXP: 0, isMVDComplete: false, endedManually: false }
    );
  }

  return last7;
}

function shortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("ro-RO", { weekday: "short", day: "numeric" });
}

export default function WeeklyView() {
  const [state, setState] = useState<AppState | null>(null);

  useEffect(() => {
    setState(loadState());
  }, []);

  if (!state) return null;

  const days = getLast7Days(state);
  const mvdCount = days.filter((d) => d.isMVDComplete).length;
  const missedCount = days.filter((d) => !d.isMVDComplete).length;

  const chartData = days.map((d) => {
    const { cappedTotal, learningXP } = computeDayXP(d.completedTaskIds);
    const execXP = cappedTotal - learningXP;
    return {
      name: shortDate(d.date),
      execXP,
      learningXP,
      total: cappedTotal,
      mvd: d.isMVDComplete,
    };
  });

  const totalXP = chartData.reduce((s, d) => s + d.total, 0);
  const totalExec = chartData.reduce((s, d) => s + d.execXP, 0);
  const totalLearning = chartData.reduce((s, d) => s + d.learningXP, 0);
  const execPct = totalXP > 0 ? Math.round((totalExec / totalXP) * 100) : 0;
  const _learningPct = totalXP > 0 ? Math.round((totalLearning / totalXP) * 100) : 0;
  void _learningPct;

  return (
    <div className="min-h-screen bg-bg-primary text-zinc-100 font-sans">
      <header className="sticky top-0 z-10 bg-bg-primary border-b border-zinc-800">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/" className="text-zinc-400 hover:text-zinc-200 transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-base font-bold tracking-tight">Review Săptămânal</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-3">
            <div className="text-xs text-zinc-500 mb-1">Total XP</div>
            <div className="text-xl font-bold text-zinc-100">{totalXP}</div>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-3">
            <div className="text-xs text-zinc-500 mb-1">Execuție</div>
            <div className="text-xl font-bold" style={{ color: "#D4A574" }}>{execPct}%</div>
          </div>
          <div className="bg-green-950/40 border border-green-900 rounded-lg px-3 py-3">
            <div className="text-xs text-green-600 mb-1">Zile MVD</div>
            <div className="text-xl font-bold text-green-400">{mvdCount}/7</div>
          </div>
          <div className="bg-red-950/30 border border-red-900 rounded-lg px-3 py-3">
            <div className="text-xs text-red-600 mb-1">Ratate</div>
            <div className="text-xl font-bold text-red-400">{missedCount}/7</div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">XP pe zile</h2>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} barCategoryGap="30%">
              <XAxis dataKey="name" tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#71717a", fontSize: 11 }} axisLine={false} tickLine={false} width={35} />
              <Tooltip
                contentStyle={{ backgroundColor: "#161616", border: "1px solid #222", borderRadius: 6, fontSize: 12 }}
                labelStyle={{ color: "#a1a1aa" }}
              />
              <Bar dataKey="execXP" stackId="a" name="Execuție" fill="#D4A574" radius={[0, 0, 0, 0]} />
              <Bar dataKey="learningXP" stackId="a" name="Învățare" fill="#8B9D77" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Day list */}
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Zile</h2>
          {days.map((d) => {
            const { cappedTotal } = computeDayXP(d.completedTaskIds);
            return (
              <div
                key={d.date}
                className="flex items-center justify-between px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  {d.isMVDComplete ? (
                    <CheckCircle2 size={16} className="text-green-400" />
                  ) : (
                    <XCircle size={16} className="text-zinc-700" />
                  )}
                  <span className="text-sm text-zinc-300 capitalize">{shortDate(d.date)}</span>
                </div>
                <span className="text-sm font-bold text-zinc-400">{cappedTotal} XP</span>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
