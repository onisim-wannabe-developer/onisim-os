import { Task } from "./types";

export const TASKS: Task[] = [
  // FOUNDATION
  { id: "prayer", label: "Rugăciune dimineața", xp: 20, category: "foundation", isAnchor: true, isMVD: true },
  { id: "bible", label: "Citit Biblia", xp: 20, category: "foundation", isAnchor: true, isMVD: true },
  { id: "sport", label: "Sport / Alergat", xp: 20, category: "foundation", isAnchor: true },
  { id: "sleep", label: "Culcare înainte de 23:00", xp: 15, category: "foundation" },

  // BUSINESS
  { id: "ads_work", label: "Muncă reală pe ads clienți min 45min", xp: 50, category: "business", isMVD: true },
  { id: "creative", label: "Creat creative pentru client", xp: 40, category: "business" },
  { id: "strategy", label: "Gândit strategie / funnel", xp: 35, category: "business" },
  { id: "ai_system", label: "Construit sistem / automatizare AI", xp: 45, category: "business" },
  { id: "client_comm", label: "Comunicare client - raport / update", xp: 25, category: "business" },
  { id: "delivery", label: "Livrat concret ceva - ads live, funnel gata", xp: 60, category: "business" },

  // BAC
  { id: "bac_study", label: "Studiu bac 1h30", xp: 25, category: "bac" },
  { id: "bac_exercises", label: "Exerciții / simulări", xp: 20, category: "bac" },

  // LEARNING
  { id: "course", label: "Curs max 1h", xp: 15, category: "learning" },
  { id: "research", label: "Research AI / marketing max 30min", xp: 10, category: "learning" },
  { id: "tutorial", label: "Tutorial pentru task real", xp: 10, category: "learning" },
];

export const CATEGORY_LABELS: Record<string, string> = {
  foundation: "Foundation",
  business: "Execuție Business",
  bac: "BAC",
  learning: "Învățare",
};

export const CATEGORY_ORDER = ["foundation", "business", "bac", "learning"];

export const MVD_TASK_IDS = ["prayer", "bible", "ads_work"];
export const ANCHOR_TASK_IDS = ["prayer", "bible", "sport"];
