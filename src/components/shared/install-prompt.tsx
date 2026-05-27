"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Share, X } from "lucide-react";
import { Logo } from "./logo";
import { NAV_ITEMS } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** Chrome/Android fire this before showing the native install banner. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "ds-install-dismissed";

function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS Safari exposes this non-standard flag when launched from the home screen.
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

/**
 * "Add to home screen" prompt. Uses the native install flow on Android/desktop
 * Chrome, and shows a manual hint on iOS Safari (which has no install event).
 */
export function InstallPrompt() {
  const pathname = usePathname();
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isStandalone()) return;
    try {
      if (localStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* private mode — just proceed */
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      setShow(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);

    // iOS Safari: no install event — detect and offer manual instructions.
    const ua = window.navigator.userAgent;
    const isIOS = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document);
    const isSafari = /^((?!chrome|crios|fxios|android).)*safari/i.test(ua);
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (isIOS && isSafari) {
      timer = setTimeout(() => {
        setIos(true);
        setShow(true);
      }, 2500);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setShow(false);
    setDeferred(null);
  };

  // Sit above the bottom nav + FAB on app screens; near the edge elsewhere.
  const onAppShell = NAV_ITEMS.some((i) => pathname.startsWith(i.href));
  const mobileBottom = onAppShell
    ? "bottom-[calc(env(safe-area-inset-bottom)_+_6.25rem)]"
    : "bottom-[calc(env(safe-area-inset-bottom)_+_1.25rem)]";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className={cn(
            "fixed inset-x-4 z-[60] mx-auto max-w-md md:inset-x-auto md:bottom-6 md:right-6 md:max-w-sm",
            mobileBottom,
          )}
          role="dialog"
          aria-label="Установить приложение"
        >
          <div className="card-surface flex items-start gap-3 rounded-3xl p-3.5 shadow-2xl shadow-black/50">
            <Logo withText={false} size="sm" />

            <div className="min-w-0 flex-1">
              {ios ? (
                <>
                  <p className="text-sm font-semibold">Добавьте на экран «Домой»</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    Нажмите{" "}
                    <Share className="inline h-3.5 w-3.5 -translate-y-px text-primary" /> «Поделиться»,
                    затем «На экран Домой».
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold">Установить Debt Slayer</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    Запуск с домашнего экрана и работа офлайн.
                  </p>
                  <button
                    onClick={install}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-primary/30"
                  >
                    <Download className="h-3.5 w-3.5" /> Установить
                  </button>
                </>
              )}
            </div>

            <button
              onClick={dismiss}
              aria-label="Закрыть"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
