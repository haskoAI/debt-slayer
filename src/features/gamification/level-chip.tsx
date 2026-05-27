"use client";

import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { Progress } from "@/components/ui/progress";

/** Compact level + XP widget for the sidebar. */
export function LevelChip() {
  const profile = useAppStore((s) => s.profile);
  const hydrated = useHydrated();
  const pct = hydrated ? Math.min(100, (profile.xp / profile.xpToNext) * 100) : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-xl bg-brand-gradient text-xs font-bold text-white">
            {hydrated ? profile.level : "–"}
          </span>
          Уровень {hydrated ? profile.level : "–"}
        </span>
        <span className="text-xs text-muted-foreground tabular">
          {hydrated ? `${profile.xp}/${profile.xpToNext}` : ""}
        </span>
      </div>
      <Progress value={pct} className="mt-2 h-1.5" />
    </div>
  );
}
