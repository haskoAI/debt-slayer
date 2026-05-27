"use client";

import { AlertTriangle, CheckCircle2, Flame, Info } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { relativeTime } from "@/utils/format";
import type { NotificationKind } from "@/types";
import { cn } from "@/lib/utils";

const ICONS: Record<NotificationKind, typeof Info> = {
  INFO: Info,
  WARNING: AlertTriangle,
  SUCCESS: CheckCircle2,
  MOTIVATION: Flame,
};

const TONE: Record<NotificationKind, string> = {
  INFO: "text-sky-400 bg-sky-500/10",
  WARNING: "text-amber-400 bg-amber-500/10",
  SUCCESS: "text-emerald-400 bg-emerald-500/10",
  MOTIVATION: "text-violet-400 bg-violet-500/10",
};

export function NotificationsSheet({ children }: { children: React.ReactNode }) {
  const notifications = useAppStore((s) => s.notifications);
  const markAllRead = useAppStore((s) => s.markAllRead);
  const markRead = useAppStore((s) => s.markNotificationRead);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between pr-8">
            <DialogTitle>Уведомления</DialogTitle>
            <Button variant="ghost" size="sm" onClick={markAllRead}>
              Прочитать все
            </Button>
          </div>
        </DialogHeader>

        <div className="-mx-2 max-h-[60vh] space-y-2 overflow-y-auto px-2">
          {notifications.map((n) => {
            const Icon = ICONS[n.kind];
            return (
              <button
                key={n.id}
                onClick={() => markRead(n.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-2xl border border-white/10 p-3 text-left transition hover:bg-white/5",
                  !n.read && "bg-white/[0.04]",
                )}
              >
                <span className={cn("mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl", TONE[n.kind])}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold">{n.title}</span>
                    {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{n.body}</span>
                  <span className="mt-1 block text-xs text-muted-foreground/70">
                    {relativeTime(n.date)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
