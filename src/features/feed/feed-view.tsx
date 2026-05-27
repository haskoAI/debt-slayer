"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, Loader2 } from "lucide-react";
import { FeedCard } from "./feed-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppStore } from "@/store/useAppStore";
import { useHydrated } from "@/hooks/use-hydrated";
import type { FeedItem } from "@/types";

type Filter = "all" | "saved";

/** Vertical, infinite-scrolling money feed. Cycles items to feel endless. */
export function FeedView() {
  const hydrated = useHydrated();
  const feed = useAppStore((s) => s.feed);
  const [filter, setFilter] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const sentinel = useRef<HTMLDivElement | null>(null);

  const base = useMemo(
    () => (filter === "saved" ? feed.filter((f) => f.saved) : feed),
    [feed, filter],
  );

  // Simulate an infinite feed by repeating items with stable, unique keys.
  const visible: (FeedItem & { _key: string })[] = useMemo(() => {
    if (base.length === 0) return [];
    const out: (FeedItem & { _key: string })[] = [];
    for (let i = 0; i < page * 6; i++) {
      const item = base[i % base.length];
      out.push({ ...item, _key: `${item.id}-${i}` });
    }
    return out;
  }, [base, page]);

  const loadMore = useCallback(() => setPage((p) => p + 1), []);

  useEffect(() => {
    if (filter === "saved") return; // don't infinitely repeat saved items
    const el = sentinel.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries[0]?.isIntersecting && loadMore(),
      { rootMargin: "240px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loadMore, filter]);

  if (!hydrated) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Лента о деньгах</h1>
          <p className="text-sm text-muted-foreground">Финансовая мудрость небольшими порциями 📚</p>
        </div>
        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList className="h-9">
            <TabsTrigger value="all" className="text-xs">Для вас</TabsTrigger>
            <TabsTrigger value="saved" className="text-xs">Сохранённое</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 py-16 text-center">
          <Bookmark className="h-7 w-7 text-muted-foreground" />
          <p className="mt-3 font-semibold">Пока ничего не сохранено</p>
          <p className="text-sm text-muted-foreground">Нажмите на закладку у любой карточки, чтобы сохранить её здесь.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => (
            <FeedCard key={item._key} item={item} />
          ))}
        </div>
      )}

      {filter === "all" && visible.length > 0 && (
        <div ref={sentinel} className="flex justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
