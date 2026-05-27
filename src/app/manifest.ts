import type { MetadataRoute } from "next";

// Static JSON — safe to prerender once at build time.
export const dynamic = "force-static";

/** Web App Manifest — makes Debt Slayer installable to the phone home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Debt Slayer — закрой долги, построй капитал",
    short_name: "Debt Slayer",
    description:
      "ИИ-помощник по финансам: закрыть долги, выстроить денежные привычки и нарастить капитал.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0f1a",
    theme_color: "#0a0f1a",
    lang: "ru",
    dir: "ltr",
    categories: ["finance", "productivity", "lifestyle"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Мои долги", short_name: "Долги", url: "/debts" },
      { name: "ИИ-коуч", short_name: "Коуч", url: "/coach" },
      { name: "Цели", short_name: "Цели", url: "/goals" },
    ],
  };
}
