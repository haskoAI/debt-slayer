"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, PiggyBank, Sparkles, Target, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

const GOALS = [
  { id: "debt", emoji: "⚔️", label: "Выбраться из долгов" },
  { id: "save", emoji: "🛟", label: "Собрать подушку" },
  { id: "invest", emoji: "📈", label: "Начать инвестировать" },
  { id: "habits", emoji: "🔥", label: "Лучшие денежные привычки" },
];

export function OnboardingFlow() {
  const router = useRouter();
  const profile = useAppStore((s) => s.profile);
  const setProfile = useAppStore((s) => s.setProfile);
  const [step, setStep] = useState(0);
  const [name, setName] = useState(profile.name === "Алексей Иванов" ? "" : profile.name);
  const [income, setIncome] = useState("");
  const [focus, setFocus] = useState<string[]>([]);

  const steps = 4;
  const next = () => setStep((s) => Math.min(steps - 1, s + 1));

  const finish = () => {
    setProfile({
      name: name || profile.name,
      monthlyIncome: Number(income) || profile.monthlyIncome,
      onboarded: true,
    });
    router.push("/dashboard");
  };

  const toggleFocus = (id: string) =>
    setFocus((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <div className="relative flex min-h-dvh flex-col px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-glow-radial" />
      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex justify-between text-xs text-muted-foreground">
            <span>Шаг {step + 1} из {steps}</span>
            <button onClick={finish} className="hover:text-foreground">Пропустить</button>
          </div>
          <Progress value={((step + 1) / steps) * 100} className="h-1.5" />
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <Step icon={<Sparkles className="h-7 w-7" />} title="Добро пожаловать в Debt Slayer" subtitle="Давайте настроим всё под вас. Для начала — как к вам обращаться?">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-name">Ваше имя</Label>
                    <Input id="ob-name" autoFocus placeholder="Алексей" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                </Step>
              )}

              {step === 1 && (
                <Step icon={<Wallet className="h-7 w-7" />} title={`Привет, ${name || "друг"} 👋`} subtitle="Сколько примерно вы получаете на руки в месяц? На этом строится ваш план — изменить можно в любой момент.">
                  <div className="space-y-1.5">
                    <Label htmlFor="ob-income">Месячный доход</Label>
                    <Input id="ob-income" autoFocus inputMode="decimal" placeholder="90000" value={income} onChange={(e) => setIncome(e.target.value)} />
                  </div>
                </Step>
              )}

              {step === 2 && (
                <Step icon={<Target className="h-7 w-7" />} title="Что сейчас важнее всего?" subtitle="Выберите всё, что откликается, — мы подстроим коучинг под вас.">
                  <div className="grid grid-cols-2 gap-3">
                    {GOALS.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => toggleFocus(g.id)}
                        className={cn(
                          "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition",
                          focus.includes(g.id)
                            ? "border-primary/40 bg-primary/10"
                            : "border-white/10 bg-white/5 hover:bg-white/10",
                        )}
                      >
                        <span className="text-2xl">{g.emoji}</span>
                        <span className="text-sm font-medium">{g.label}</span>
                      </button>
                    ))}
                  </div>
                </Step>
              )}

              {step === 3 && (
                <Step icon={<PiggyBank className="h-7 w-7" />} title="Всё готово! 🎉" subtitle="Мы загрузили демо, чтобы вы сразу всё изучили. Добавляйте свои долги и цели, когда будете готовы.">
                  <div className="space-y-2">
                    {["Персональный план погашения", "ИИ-коуч готов", "Серии и награды открыты"].map((t) => (
                      <div key={t} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm">
                        <Check className="h-4 w-4 text-primary" /> {t}
                      </div>
                    ))}
                  </div>
                </Step>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="mt-8">
          {step < steps - 1 ? (
            <Button variant="gradient" size="lg" className="w-full" onClick={next}>
              Продолжить <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="gradient" size="lg" className="w-full" onClick={finish}>
              Войти в Debt Slayer <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function Step({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="grid h-16 w-16 place-items-center rounded-3xl bg-brand-gradient text-white shadow-lg shadow-primary/30">
        {icon}
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted-foreground">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
