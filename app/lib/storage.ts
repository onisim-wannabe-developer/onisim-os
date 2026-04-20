import { AppState, DayState, StreakData } from "./types";

const STORAGE_KEY = "onisim-os-state";

function getTodayDate(): string {
  return new Date().toISOString().split("T")[0];
}

function getDefaultStreak(): StreakData {
  return { prayer: 0, bible: 0, sport: 0, lastPrayer: null, lastBible: null, lastSport: null };
}

function getDefaultDayState(date: string): DayState {
  return {
    date,
    completedTaskIds: [],
    totalXP: 0,
    learningXP: 0,
    isMVDComplete: false,
    endedManually: false,
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") {
    const today = getTodayDate();
    return { today: getDefaultDayState(today), streaks: getDefaultStreak(), history: [], totalLifetimeXP: 0 };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const today = getTodayDate();
      return { today: getDefaultDayState(today), streaks: getDefaultStreak(), history: [], totalLifetimeXP: 0 };
    }

    const state: AppState = JSON.parse(raw);
    const today = getTodayDate();

    // Midnight reset: if stored date != today, archive and reset
    if (state.today.date !== today) {
      const archived = { ...state.today };
      const newHistory = [archived, ...state.history].slice(0, 90);
      const newState: AppState = {
        today: getDefaultDayState(today),
        streaks: state.streaks,
        history: newHistory,
        totalLifetimeXP: state.totalLifetimeXP,
      };
      saveState(newState);
      return newState;
    }

    return state;
  } catch {
    const today = getTodayDate();
    return { today: getDefaultDayState(today), streaks: getDefaultStreak(), history: [], totalLifetimeXP: 0 };
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function exportJSON(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `onisim-os-backup-${getTodayDate()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importJSON(file: File, onSuccess: (state: AppState) => void): void {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const state: AppState = JSON.parse(e.target?.result as string);
      saveState(state);
      onSuccess(state);
    } catch {
      alert("Fișier invalid.");
    }
  };
  reader.readAsText(file);
}
