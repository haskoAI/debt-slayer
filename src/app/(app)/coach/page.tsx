import type { Metadata } from "next";
import { ChatView } from "@/features/coach/chat-view";

export const metadata: Metadata = { title: "Коуч" };

export default function CoachPage() {
  return <ChatView />;
}
