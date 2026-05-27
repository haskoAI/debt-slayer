import { cn } from "@/lib/utils";

/** Shimmering placeholder used for loading states across the app. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("shimmer rounded-2xl bg-white/5", className)}
      {...props}
    />
  );
}

export { Skeleton };
