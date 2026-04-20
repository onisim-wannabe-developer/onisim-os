import { AppState, DayState, Level, StreakData } from "./types";
import { TASKS, MVD_TASK_IDS } from "./tasks";

export function getLevel(totalXP: number): Level {
  if (totalXP >= 15000) return "Comandant";
  if (totalXP >= 7000) return "Strateg";
  if (totalXP >= 3000) return "Operator";
  if (totalXP >= 1000) return "Practician";
  return "Ucenic";
}

export function getLevelProgress(totalXP: number): { current: number; min: number; max: number } {
  const thresholds = [0, 1000, 3000, 7000, 15000, Infinity];
  for (let i = 0; i < thresholds.length - 1; i++) {
    if (totalXP < thresholds[i + 1]) {
      return { current: totalXP - thresholds[i], min: thresholds[i], max: thresholds[i + 1] };
    }
  }
  return { current: totalXP - 15000, min: 15000, max: 15000 + 10000 };
}

export function isMVDComplete(completedIds: string[]): boolean {
  return MVD_TASK_IDS.every((id) => completedIds.includes(id));
}

export function computeDayXP(completedIds: string[]): { totalXP: number; learningXP: number; cappedTotal: number } {
  let rawTotal = 0;
  let learningXP = 0;

  for (const id of completedIds) {
    const task = TASKS.find((t) => t.id === id);
    if (!task) continue;
    if (task.category === "learning") {
      learningXP += task.xp;
    } else {
      rawTotal += task.xp;
    }
  }

  const cap = Math.floor((rawTotal + learningXP) * 0.25);
  const cappedLearning = Math.min(learningXP, cap === 0 ? learningXP : cap);
  const cappedTotal = rawTotal + cappedLearning;

  return { totalXP: rawTotal + learningXP, learningXP, cappedTotal };
}

export function isLearningOverLimit(completedIds: string[]): boolean {
  const { totalXP, learningXP } = computeDayXP(completedIds);
  if (totalXP === 0) return false;
  return learningXP / totalXP > 0.25;
}

function getPrevDate(dateStr: string): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

export function updateStreaks(streaks: StreakData, completedIds: string[], today: string): StreakData {
  const updated = { ...streaks };

  const anchors = [
    { id: "prayer", streakKey: "prayer" as const, lastKey: "lastPrayer" as const },
    { id: "bible", streakKey: "bible" as const, lastKey: "lastBible" as const },
    { id: "sport", streakKey: "sport" as const, lastKey: "lastSport" as const },
  ];

  for (const anchor of anchors) {
    const done = completedIds.includes(anchor.id);
    const last = updated[anchor.lastKey];

    if (done) {
      if (last === today) {
        // Already counted today, no change
      } else if (last === getPrevDate(today)) {
        updated[anchor.streakKey]++;
        updated[anchor.lastKey] = today;
      } else {
        updated[anchor.streakKey] = 1;
        updated[anchor.lastKey] = today;
      }
    }
    // If not done, don't reset yet — reset happens at next day load if last != yesterday
  }

  return updated;
}

export function checkAndResetStreaks(streaks: StreakData, today: string): StreakData {
  const updated = { ...streaks };
  const yesterday = getPrevDate(today);

  const anchors = [
    { streakKey: "prayer" as const, lastKey: "lastPrayer" as const },
    { streakKey: "bible" as const, lastKey: "lastBible" as const },
    { streakKey: "sport" as const, lastKey: "lastSport" as const },
  ];

  for (const anchor of anchors) {
    const last = updated[anchor.lastKey];
    if (last !== null && last !== today && last !== yesterday) {
      updated[anchor.streakKey] = 0;
    }
  }

  return updated;
}

export function toggleTask(state: AppState, taskId: string): AppState {
  const today = state.today.date;
  const wasCompleted = state.today.completedTaskIds.includes(taskId);
  const newCompleted = wasCompleted
    ? state.today.completedTaskIds.filter((id) => id !== taskId)
    : [...state.today.completedTaskIds, taskId];

  const { cappedTotal, learningXP } = computeDayXP(newCompleted);
  const mvd = isMVDComplete(newCompleted);
  const newStreaks = updateStreaks(state.streaks, newCompleted, today);

  const prevXP = computeDayXP(state.today.completedTaskIds).cappedTotal;
  const xpDiff = cappedTotal - prevXP;

  const newDay: DayState = {
    ...state.today,
    completedTaskIds: newCompleted,
    totalXP: cappedTotal,
    learningXP,
    isMVDComplete: mvd,
  };

  return {
    ...state,
    today: newDay,
    streaks: newStreaks,
    totalLifetimeXP: Math.max(0, state.totalLifetimeXP + xpDiff),
  };
}

export function endDay(state: AppState): AppState {
  const newToday: DayState = { ...state.today, endedManually: true };
  return { ...state, today: newToday };
}
