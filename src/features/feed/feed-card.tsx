"use client";

import { Bookmark, Clock, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";
import { formatNumber } from "@/utils/format";
import type { FeedItem, FeedKind } from "@/types";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<FeedKind, string> = {
  TIP: "Совет",
  BOOK: "Из книги",
  INVESTING: "Инвестиции",
  MINDSET: "Мышление",
  CHALLENGE: "Челлендж",
};

export function FeedCard({ item }: { item: FeedItem }) {
  const toggleLike = useAppStore((s) => s.toggleLike);
  const toggleSave = useAppStore((s) => s.toggleSave);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-card/70 backdrop-blur-xl"
    >
      <div className={cn("relative h-24 bg-gradient-to-br p-4", item.accent)}>
        <span className="rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {KIND_LABEL[item.kind]}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
      </div>

      <div className="-mt-6 px-5 pb-4">
        <h3 className="text-lg font-bold leading-tight">{item.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>

        {item.source && (
          <p className="mt-3 text-xs italic text-muted-foreground/80">
            — {item.author}, <span className="not-italic">{item.source}</span>
          </p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {item.readMinutes} мин
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => toggleLike(item.id)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition",
                item.liked ? "bg-rose-500/15 text-rose-400" : "text-muted-foreground hover:bg-white/5",
              )}
            >
              <Heart className={cn("h-4 w-4", item.liked && "fill-current")} />
              {formatNumber(item.likes, true)}
            </button>
            <button
              onClick={() => toggleSave(item.id)}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full transition",
                item.saved ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-white/5",
              )}
              aria-label="Сохранить"
            >
              <Bookmark className={cn("h-4 w-4", item.saved && "fill-current")} />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
