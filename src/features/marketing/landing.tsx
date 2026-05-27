"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Flame,
  LineChart,
  Newspaper,
  Sparkles,
  Star,
  Swords,
  Target,
  Trophy,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

const FEATURES = [
  { icon: Swords, title: "Умные планы погашения", desc: "«Снежный ком» или «лавина», смоделированные на ваших реальных числах вплоть до даты закрытия долгов." },
  { icon: Sparkles, title: "ИИ-коуч по деньгам", desc: "Четыре агента-специалиста — по долгам, бюджету, тратам и мотивации — в кармане 24/7." },
  { icon: BarChart3, title: "Аналитика трат", desc: "Видно, куда уходит каждый рубль, плюс одно важное изменение, которое стоит сделать на этой неделе." },
  { icon: Target, title: "Цели, которые держатся", desc: "Подушка безопасности, та самая поездка, первые инвестиции — с этапами и прогнозами." },
  { icon: Trophy, title: "Прогресс как в игре", desc: "Опыт, уровни, серии и награды превращают полезные привычки в игру, в которой хочется победить." },
  { icon: LineChart, title: "Симулятор будущего", desc: "Смотрите, как сложный процент делает всю работу, и прогнозируйте свой капитал на годы вперёд." },
];

const STEPS = [
  { n: "1", title: "Добавьте свои долги", desc: "Карты, кредиты — что угодно. Соберём остатки, ставки и минимальные платежи." },
  { n: "2", title: "Получите план", desc: "ИИ строит самый быстрый и дешёвый путь к жизни без долгов." },
  { n: "3", title: "Набирайте обороты", desc: "Ежедневные отметки, серии и коучинг держат вас в графике." },
];

const TESTIMONIALS = [
  { name: "Майя Т.", role: "Погасила 210 000 ₽", quote: "Симулятор погашения всё расставил по местам. Я на 8 месяцев впереди, чем если бы действовала наугад." },
  { name: "Артём П.", role: "Собрал подушку 170 000 ₽", quote: "Это как Duolingo для денег. Серия странно затягивает — в хорошем смысле." },
  { name: "Света Р.", role: "Без долгов 🎉", quote: "ИИ-коуч не раз отговаривал меня от срыва. Ради одного только спокойствия уже стоит." },
];

const PRICING = [
  {
    name: "Бесплатно",
    price: "0 ₽",
    period: "навсегда",
    features: ["Трекер долгов + планы погашения", "Ежедневная лента о деньгах", "Базовый ИИ-коуч", "Серии и награды"],
    cta: "Начать бесплатно",
    highlight: false,
  },
  {
    name: "Pro",
    price: "790 ₽",
    period: "/мес",
    features: ["Всё из бесплатного тарифа", "Безлимитный ИИ-коучинг", "Продвинутая аналитика и инсайты", "Симулятор будущего капитала", "Приоритетная поддержка"],
    cta: "Перейти на Pro",
    highlight: true,
  },
];

export function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition hover:text-foreground">Возможности</a>
            <a href="#how" className="transition hover:text-foreground">Как это работает</a>
            <a href="#pricing" className="transition hover:text-foreground">Тарифы</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Войти</Link>
            </Button>
            <Button variant="gradient" size="sm" asChild>
              <Link href="/register">Начать</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 bg-glow-radial" />
        <div className="container relative flex flex-col items-center px-4 py-20 text-center md:py-28">
          <motion.div {...reveal}>
            <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Ваш ИИ-помощник по финансам
            </Badge>
          </motion.div>

          <motion.h1
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.05 }}
            className="mt-6 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
          >
            Закройте свои долги.
            <br />
            <span className="text-gradient">Постройте настоящий капитал.</span>
          </motion.h1>

          <motion.p
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.1 }}
            className="mt-5 max-w-xl text-lg text-muted-foreground"
          >
            Debt Slayer превращает погашение долгов в игру, которую можно выиграть, — с ИИ-коучингом,
            умными планами погашения и привычками, которые действительно закрепляются.
          </motion.p>

          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.15 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button variant="gradient" size="lg" asChild>
              <Link href="/register">
                Начать — это бесплатно <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/dashboard">Посмотреть живое демо</Link>
            </Button>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.2 }}
            className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            Нас любят 12 000+ покорителей долгов
          </motion.div>

          {/* Hero mock */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-14 w-full max-w-sm"
          >
            <HeroMock />
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="container grid grid-cols-3 gap-4 py-8 text-center">
          {[
            { v: "80 млн ₽+", l: "Закрыто долгов" },
            { v: "12 тыс.+", l: "Активных пользователей" },
            { v: "4,9★", l: "Средняя оценка" },
          ].map((s) => (
            <div key={s.l}>
              <p className="text-2xl font-bold text-gradient md:text-3xl">{s.v}</p>
              <p className="text-xs text-muted-foreground md:text-sm">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container px-4 py-20">
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Всё, что нужно, чтобы победить в деньгах</h2>
          <p className="mt-3 text-muted-foreground">
            Не просто трекер — целая система, чтобы выбраться из долгов и больше в них не возвращаться.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.05 }}
              className="group rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl transition hover:border-primary/30"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 transition group-hover:bg-primary/20">
                <f.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container px-4 py-20">
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Три шага к жизни без долгов</h2>
        </motion.div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.div key={s.n} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-xl font-bold text-white shadow-lg shadow-primary/30">
                {s.n}
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container px-4 py-20">
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Люди реально справляются</h2>
        </motion.div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.06 }}
              className="rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-primary">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container px-4 py-20">
        <motion.div {...reveal} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Простые и честные тарифы</h2>
          <p className="mt-3 text-muted-foreground">Начните бесплатно. Перейдите выше, когда захотите ускориться.</p>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
          {PRICING.map((p, i) => (
            <motion.div
              key={p.name}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className={`relative rounded-3xl border p-7 ${
                p.highlight
                  ? "border-primary/40 bg-gradient-to-b from-primary/10 to-card/60"
                  : "border-white/10 bg-card/60"
              } backdrop-blur-xl`}
            >
              {p.highlight && (
                <Badge variant="default" className="absolute -top-3 left-7 gap-1">
                  <Flame className="h-3 w-3" /> Популярный
                </Badge>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <div className="mt-2 flex items-end gap-1">
                <span className="text-4xl font-bold">{p.price}</span>
                <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant={p.highlight ? "gradient" : "outline"} className="mt-7 w-full" asChild>
                <Link href="/register">{p.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container px-4 py-20">
        <motion.div
          {...reveal}
          className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/15 via-card/60 to-accent/15 p-10 text-center md:p-16"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ваша дата свободы от долгов начинается сегодня</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              Присоединяйтесь к тысячам тех, кто превращает финансовый стресс в финансовые победы. Начать — бесплатно.
            </p>
            <Button variant="gradient" size="lg" className="mt-8" asChild>
              <Link href="/register">
                Начать путь <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="container flex flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <Logo size="sm" />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Debt Slayer. Образовательный инструмент — не финансовая консультация.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/feed" className="flex items-center gap-1 transition hover:text-foreground">
              <Newspaper className="h-3.5 w-3.5" /> Лента
            </Link>
            <Link href="/dashboard" className="transition hover:text-foreground">Демо</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/** A small stylised dashboard mock for the hero. */
function HeroMock() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-card/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div className="text-left">
          <p className="text-xs text-muted-foreground">Общий долг</p>
          <p className="text-3xl font-bold tabular">340 000 ₽</p>
        </div>
        <Badge variant="success" className="gap-1">
          <Flame className="h-3 w-3" /> Серия 12 дней
        </Badge>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "38%" }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="h-full rounded-full bg-brand-gradient"
        />
      </div>
      <p className="mt-2 text-left text-xs text-muted-foreground">Погашено 38% · без долгов к марту 2028</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { l: "Накоплено", v: "127 тыс. ₽" },
          { l: "Индекс", v: "72" },
          { l: "Уровень", v: "7" },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center">
            <p className="text-sm font-bold tabular">{s.v}</p>
            <p className="text-[10px] text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/10 p-3 text-left">
        <Sparkles className="h-4 w-4 shrink-0 text-primary" />
        <p className="text-xs">Сначала гасите карту под 30% — это сэкономит 12 000 ₽ на процентах. ⚔️</p>
      </div>
    </div>
  );
}
