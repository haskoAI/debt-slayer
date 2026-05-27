"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

/** Floating "ask the coach" button. Hidden on the coach screen itself. */
export function CoachFab() {
  const pathname = usePathname();
  if (pathname.startsWith("/coach")) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed bottom-[calc(env(safe-area-inset-bottom)_+_5rem)] right-4 z-40 md:bottom-6 md:right-6"
      >
        <Link
          href="/coach"
          aria-label="Спросить ИИ-коуча"
          className="group grid h-14 w-14 place-items-center rounded-full bg-brand-gradient shadow-2xl shadow-primary/40"
        >
          <Sparkles className="h-6 w-6 text-white transition-transform group-hover:scale-110" />
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/30" />
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}
