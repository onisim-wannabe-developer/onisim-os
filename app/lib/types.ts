export type Category = "foundation" | "business" | "bac" | "learning";

export interface Task {
  id: string;
  label: string;
  xp: number;
  category: Category;
  isAnchor?: boolean;
  isMVD?: boolean;
}

export interface DayState {
  date: string; // ISO date string YYYY-MM-DD
  completedTaskIds: string[];
  totalXP: number;
  learningXP: number;
  isMVDComplete: boolean;
  endedManually: boolean;
}

export interface StreakData {
  prayer: number;
  bible: number;
  sport: number;
  lastPrayer: string | null;
  lastBible: string | null;
  lastSport: string | null;
}

export type Level = "Ucenic" | "Practician" | "Operator" | "Strateg" | "Comandant";

export interface AppState {
  today: DayState;
  streaks: StreakData;
  history: DayState[];
  totalLifetimeXP: number;
}
