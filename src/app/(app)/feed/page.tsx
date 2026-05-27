import type { Metadata } from "next";
import { FeedView } from "@/features/feed/feed-view";

export const metadata: Metadata = { title: "Лента" };

export default function FeedPage() {
  return <FeedView />;
}
