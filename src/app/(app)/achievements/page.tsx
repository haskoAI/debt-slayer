import type { Metadata } from "next";
import { AchievementsView } from "@/features/gamification/achievements-view";

export const metadata: Metadata = { title: "Награды" };

export default function AchievementsPage() {
  return <AchievementsView />;
}
