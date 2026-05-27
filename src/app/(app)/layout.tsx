import { DesktopSidebar } from "@/components/shared/desktop-sidebar";
import { BottomNav } from "@/components/shared/bottom-nav";
import { TopBar } from "@/components/shared/top-bar";
import { CoachFab } from "@/components/shared/coach-fab";

/** The authenticated app shell: sidebar (desktop) + bottom nav (mobile). */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <DesktopSidebar />
      <div className="min-w-0 flex-1">
        <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-1 md:max-w-3xl md:pb-12 md:pt-4">
          <TopBar />
          {children}
        </main>
      </div>
      <BottomNav />
      <CoachFab />
    </div>
  );
}
