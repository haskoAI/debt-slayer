import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/providers";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Debt Slayer — Закрой долги. Построй капитал.",
    template: "%s · Debt Slayer",
  },
  description:
    "Ваш ИИ-помощник по финансам: закрыть долги, выстроить денежные привычки и нарастить настоящий капитал — со стратегиями погашения, целями в игровой форме и коучем в кармане.",
  keywords: ["погашение долгов", "личные финансы", "ИИ финансовый коуч", "бюджет", "накопления"],
  authors: [{ name: "Debt Slayer" }],
  applicationName: "Debt Slayer",
  formatDetection: { telephone: false },
  appleWebApp: {
    capable: true,
    title: "Debt Slayer",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Debt Slayer — Закрой долги. Построй капитал.",
    description: "Ваш ИИ-помощник по финансам: закрыть долги и построить капитал.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  // Let content extend under the notch / home indicator so safe-area insets work.
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="min-h-dvh font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
