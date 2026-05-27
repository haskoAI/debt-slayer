"use client";

import { Toaster } from "sonner";
import { PwaRegister } from "./pwa-register";
import { InstallPrompt } from "./install-prompt";

/** App-wide client providers: toasts + PWA install/service-worker. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PwaRegister />
      <InstallPrompt />
      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          style: {
            background: "rgba(20,24,33,0.9)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
            color: "#fff",
          },
        }}
      />
    </>
  );
}
