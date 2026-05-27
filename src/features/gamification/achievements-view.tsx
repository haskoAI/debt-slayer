"use client";

import { Lock, Trophy, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FadeIn, Stagger, StaggerItem } from "@/components/shared/motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScoreRing } from "@/features/dashboard/score-ring";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const CHALLENGES = [
  { id: "c1", emoji: "🚫", title: "7 дней без трат", desc: "Неделя только на необходимое", xp: 150, progress: 0.43 },
  { id: "c2", emoji: "💸", title: "Неделя округлений", desc: "Сдачу — в счёт долга", xp: 80, progress: 0.7 },
  { id: "c3", emoji: "📚", title: "Прочитать 5 карточек", desc: "Прокачайте денежное мышление", xp: 60, progress: 0.6 },
];

export function AchievementsView() {
  const hydrated = useHydrated();
  const profile = useAppStore((s) => s.profile);
  const achievements = useAppStore((s) => s.achievements);

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const unlocked = achievements.filter((a) => a.unlocked);
  const totalXp = unlocked.reduce((s, a) => s + a.xp, 0);
  const levelPct = Math.min(100, (profile.xp / profile.xpToNext) * 100);

  return (
    <div className="space-y-5">
      <FadeIn>
        <h1 className="text-xl font-bold">Награды</h1>
        <p className="text-sm text-muted-foreground">Прокачайте свою финансовую жизнь 🏆</p>
      </FadeIn>

      {/* Level hero */}
      <FadeIn>
        <Card className="relative overflow-hidden p-5">
          <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <ScoreRing value={Math.round(levelPct)} size={92} stroke={9} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-gradient text-sm font-bold text-white">
                  {profile.level}
                </span>
                <span className="text-lg font-bold">Уровень {profile.level}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {profile.xpToNext - profile.xp} XP до уровня {profile.level + 1}
              </p>
              <Progress value={levelPct} className="mt-2 h-2" />
            </div>
          </div>

          <div className="relative mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat icon={<Zap className="h-4 w-4 text-amber-400" />} label="Всего XP" value={String(totalXp + profile.xp)} />
            <Stat icon={<Trophy className="h-4 w-4 text-emerald-400" />} label="Открыто" value={`${unlocked.length}/${achievements.length}`} />
            <Stat icon={<span className="text-base">🔥</span>} label="Уровень" value={String(profile.level)} />
          </div>
        </Card>
      </FadeIn>

      {/* Challenges */}
      <FadeIn delay={0.05}>
        <SectionHeading title="Активные челленджи" subtitle="Бонусный XP" />
        <div className="space-y-3">
          {CHALLENGES.map((c) => (
            <Card key={c.id} className="flex items-center gap-3 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/5 text-xl">
                {c.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-semibold">{c.title}</p>
                  <Badge variant="warning" className="text-[10px]">+{c.xp} XP</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
                <Progress value={c.progress * 100} className="mt-2 h-1.5" />
              </div>
            </Card>
          ))}
        </div>
      </FadeIn>

      {/* Achievements grid */}
      <FadeIn delay={0.1}>
        <SectionHeading title="Достижения" subtitle={`получено ${unlocked.length}`} />
        <Stagger className="grid grid-cols-3 gap-3">
          {achievements.map((a) => (
            <StaggerItem key={a.id}>
              <div
                className={cn(
                  "flex h-full flex-col items-center rounded-3xl border p-3 text-center transition",
                  a.unlocked
                    ? "border-primary/20 bg-primary/5"
                    : "border-white/10 bg-white/[0.02] opacity-80",
                )}
              >
                <div className="relative">
                  <span className={cn("text-3xl", !a.unlocked && "grayscale")}>{a.emoji}</span>
                  {!a.unlocked && (
                    <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border border-white/10 bg-background">
                      <Lock className="h-2.5 w-2.5 text-muted-foreground" />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[11px] font-semibold leading-tight">{a.title}</p>
                <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{a.description}</p>
                {!a.unlocked && a.progress > 0 && (
                  <Progress value={a.progress * 100} className="mt-2 h-1" />
                )}
                {a.unlocked && (
                  <Badge variant="success" className="mt-2 text-[9px]">+{a.xp} XP</Badge>
                )}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </FadeIn>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-2.5">
      <div className="flex items-center justify-center gap-1">{icon}</div>
      <p className="mt-1 text-sm font-bold tabular">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}
