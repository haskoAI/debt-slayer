"use client";

import Link from "next/link";
import { Bell, Flame } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { initials } from "@/utils/format";
import { NotificationsSheet } from "@/features/dashboard/notifications-sheet";

/** Sticky top bar: greeting, streak flame, notifications, avatar. */
export function TopBar() {
  const profile = useAppStore((s) => s.profile);
  const streak = useAppStore((s) => s.streak);
  const hydrated = useHydrated();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер";

  return (
    <header className="sticky top-0 z-30 -mx-4 mb-4 bg-background/70 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{greeting} 👋</p>
          <p className="truncate text-lg font-bold leading-tight">
            {hydrated ? profile.name : "…"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1.5">
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-bold tabular text-amber-400">
              {hydrated ? streak.current : 0}
            </span>
          </div>

          <NotificationsSheet>
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10 active:scale-95">
              <Bell className="h-4 w-4" />
              <UnreadDot />
            </button>
          </NotificationsSheet>

          <Link href="/dashboard">
            <Avatar className="h-9 w-9 border border-white/10">
              {profile.avatar ? <AvatarImage src={profile.avatar} alt={profile.name} /> : null}
              <AvatarFallback>{hydrated ? initials(profile.name) : "…"}</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}

function UnreadDot() {
  const unread = useAppStore((s) => s.notifications.some((n) => !n.read));
  if (!unread) return null;
  return (
    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
  );
}
