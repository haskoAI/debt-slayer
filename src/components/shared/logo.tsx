import { Swords } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  withText = true,
  size = "md",
}: {
  className?: string;
  withText?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const box = size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";
  const icon = size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";
  const text = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          "grid place-items-center rounded-2xl bg-brand-gradient shadow-lg shadow-primary/30",
          box,
        )}
      >
        <Swords className={cn("text-white", icon)} />
      </div>
      {withText && (
        <span className={cn("font-bold tracking-tight", text)}>
          Debt<span className="text-gradient">Slayer</span>
        </span>
      )}
    </div>
  );
}
