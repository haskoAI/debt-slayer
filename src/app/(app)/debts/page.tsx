import type { Metadata } from "next";
import { DebtsView } from "@/features/debts/debts-view";

export const metadata: Metadata = { title: "Долги" };

export default function DebtsPage() {
  return <DebtsView />;
}
