import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-glow-radial" />
      <div className="relative">
        <Logo size="lg" className="justify-center" />
        <p className="mt-8 text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-2 text-xl font-bold">Эта страница ускользнула из бюджета</h1>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          Не удалось найти то, что вы искали. Давайте вернёмся в строй.
        </p>
        <Button variant="gradient" className="mt-6" asChild>
          <Link href="/dashboard">На главную</Link>
        </Button>
      </div>
    </div>
  );
}
