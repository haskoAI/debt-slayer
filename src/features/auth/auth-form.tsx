"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { useAppStore } from "@/store/useAppStore";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const setProfile = useAppStore((s) => s.setProfile);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isRegister = mode === "register";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();

    // Demo mode — no Supabase configured. Persist name locally and continue.
    if (!supabase) {
      if (isRegister && name) setProfile({ name });
      toast.success(isRegister ? "Добро пожаловать в Debt Slayer! ⚔️" : "С возвращением!");
      router.push(isRegister ? "/onboarding" : "/dashboard");
      return;
    }

    try {
      if (isRegister) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name } },
        });
        if (error) throw error;
        if (name) setProfile({ name, email });
        toast.success("Аккаунт создан! Давайте всё настроим.");
        router.push("/onboarding");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("С возвращением!");
        router.push("/dashboard");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Что-то пошло не так");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6">
      <div className="text-center">
        <h1 className="text-xl font-bold">{isRegister ? "Создайте аккаунт" : "С возвращением"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {isRegister ? "Начните путь к жизни без долгов" : "Войдите, чтобы продолжить покорять долги"}
        </p>
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
        {isRegister && (
          <div className="space-y-1.5">
            <Label htmlFor="name">Имя</Label>
            <Input id="name" placeholder="Алексей Иванов" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <div className="space-y-1.5">
          <Label htmlFor="email">Эл. почта</Label>
          <Input id="email" type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Пароль</Label>
          <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        <Button type="submit" variant="gradient" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
          {isRegister ? "Создать аккаунт" : "Войти"}
        </Button>
      </form>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        {isRegister ? (
          <>
            Уже есть аккаунт?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Войти
            </Link>
          </>
        ) : (
          <>
            Впервые здесь?{" "}
            <Link href="/register" className="font-medium text-primary hover:underline">
              Создать аккаунт
            </Link>
          </>
        )}
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Или{" "}
        <Link href="/dashboard" className="text-primary hover:underline">
          посмотрите демо
        </Link>{" "}
        — регистрация не нужна.
      </p>
    </Card>
  );
}
