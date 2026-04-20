"use client";
import { CheckCircle2, XCircle } from "lucide-react";

interface MVDBadgeProps {
  isMVDComplete: boolean;
}

export default function MVDBadge({ isMVDComplete }: MVDBadgeProps) {
  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 mx-4 rounded-md text-sm font-bold border ${
        isMVDComplete
          ? "bg-green-950/40 border-green-800 text-green-400"
          : "bg-red-950/30 border-red-900 text-red-400"
      }`}
    >
      {isMVDComplete ? (
        <>
          <CheckCircle2 size={16} />
          <span>Ziua e salvată</span>
        </>
      ) : (
        <>
          <XCircle size={16} />
          <span>MVD neîndeplinit — Rugăciune + Biblie + Muncă ads</span>
        </>
      )}
    </div>
  );
}
