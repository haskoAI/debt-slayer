/**
 * Realistic demo data. Used as the default state of the local store (demo mode)
 * and mirrored by prisma/seed.ts to populate a real database.
 *
 * Персона: «Алексей», 29 лет, доход 90 000 ₽/мес на руки, несёт ~340 000 ₽ долга,
 * набирает обороты. Числа подобраны так, чтобы симулятор погашения и индекс
 * здоровья выглядели правдоподобно.
 */
import type {
  Achievement,
  AppNotification,
  Debt,
  FeedItem,
  Goal,
  Streak,
  Transaction,
  UserProfile,
} from "@/types";

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
const monthsFromNow = (n: number) =>
  new Date(new Date().setMonth(new Date().getMonth() + n)).toISOString();

export const demoProfile: UserProfile = {
  id: "demo-user",
  name: "Алексей Иванов",
  email: "alex@debtslayer.app",
  level: 7,
  xp: 2450,
  xpToNext: 3000,
  monthlyIncome: 90000,
  currency: "RUB",
  onboarded: true,
  joinedAt: daysAgo(96),
};

export const demoDebts: Debt[] = [
  {
    id: "debt-visa",
    name: "Кредитная карта Сбер",
    type: "CREDIT_CARD",
    balance: 80000,
    originalBalance: 115000,
    apr: 24.9,
    minPayment: 2400,
    dueDay: 15,
    createdAt: daysAgo(96),
  },
  {
    id: "debt-store",
    name: "Кредитная карта Тинькофф",
    type: "CREDIT_CARD",
    balance: 18000,
    originalBalance: 28000,
    apr: 29.9,
    minPayment: 650,
    dueDay: 5,
    createdAt: daysAgo(90),
  },
  {
    id: "debt-auto",
    name: "Автокредит",
    type: "AUTO",
    balance: 165000,
    originalBalance: 270000,
    apr: 11.9,
    minPayment: 5600,
    dueDay: 20,
    createdAt: daysAgo(96),
  },
  {
    id: "debt-student",
    name: "Образовательный кредит",
    type: "STUDENT",
    balance: 78000,
    originalBalance: 170000,
    apr: 9.9,
    minPayment: 2100,
    dueDay: 28,
    createdAt: daysAgo(96),
  },
];

export const demoGoals: Goal[] = [
  {
    id: "goal-emergency",
    name: "Подушка безопасности",
    type: "EMERGENCY_FUND",
    targetAmount: 170000,
    currentAmount: 45000,
    targetDate: monthsFromNow(14),
    monthlyContribution: 5000,
    emoji: "🛟",
    createdAt: daysAgo(80),
    milestones: [
      { id: "m1", label: "Первые 20 000 ₽", amount: 20000, reached: true },
      { id: "m2", label: "Месяц расходов", amount: 55000, reached: false },
      { id: "m3", label: "Три месяца", amount: 170000, reached: false },
    ],
  },
  {
    id: "goal-japan",
    name: "Поездка в Японию",
    type: "SAVINGS",
    targetAmount: 75000,
    currentAmount: 21000,
    targetDate: monthsFromNow(10),
    monthlyContribution: 3000,
    emoji: "🗾",
    createdAt: daysAgo(40),
    milestones: [
      { id: "m1", label: "Авиабилеты", amount: 23000, reached: false },
      { id: "m2", label: "Отели", amount: 52000, reached: false },
      { id: "m3", label: "Деньги на месте", amount: 75000, reached: false },
    ],
  },
  {
    id: "goal-invest",
    name: "Первые 200 000 ₽ в инвестициях",
    type: "INVESTMENT",
    targetAmount: 200000,
    currentAmount: 60000,
    targetDate: monthsFromNow(24),
    monthlyContribution: 4000,
    emoji: "📈",
    createdAt: daysAgo(60),
    milestones: [
      { id: "m1", label: "Открыть счёт", amount: 2000, reached: true },
      { id: "m2", label: "100 000 ₽", amount: 100000, reached: false },
      { id: "m3", label: "200 000 ₽", amount: 200000, reached: false },
    ],
  },
];

export const demoTransactions: Transaction[] = [
  { id: "t1", type: "INCOME", category: "INCOME", amount: 90000, merchant: "ООО «Ромашка»", date: daysAgo(2), note: "Зарплата" },
  { id: "t2", type: "EXPENSE", category: "HOUSING", amount: 35000, merchant: "Аренда квартиры", date: daysAgo(3) },
  { id: "t3", type: "EXPENSE", category: "GROCERIES", amount: 1800, merchant: "Пятёрочка", date: daysAgo(1) },
  { id: "t4", type: "EXPENSE", category: "DINING", amount: 720, merchant: "Теремок", date: daysAgo(1) },
  { id: "t5", type: "EXPENSE", category: "TRANSPORT", amount: 1000, merchant: "Лукойл", date: daysAgo(4) },
  { id: "t6", type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 299, merchant: "Кинопоиск", date: daysAgo(5) },
  { id: "t7", type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 199, merchant: "Яндекс.Музыка", date: daysAgo(6) },
  { id: "t8", type: "EXPENSE", category: "ENTERTAINMENT", amount: 800, merchant: "Кинотеатр «Каро»", date: daysAgo(7) },
  { id: "t9", type: "EXPENSE", category: "DEBT_PAYMENT", amount: 2400, merchant: "Кредитная карта Сбер", date: daysAgo(8) },
  { id: "t10", type: "EXPENSE", category: "SHOPPING", amount: 2400, merchant: "Wildberries", date: daysAgo(9) },
  { id: "t11", type: "EXPENSE", category: "DINING", amount: 1200, merchant: "Яндекс.Еда", date: daysAgo(10) },
  { id: "t12", type: "EXPENSE", category: "UTILITIES", amount: 2100, merchant: "Коммунальные услуги", date: daysAgo(11) },
  { id: "t13", type: "EXPENSE", category: "HEALTH", amount: 650, merchant: "Фитнес-клуб", date: daysAgo(12) },
  { id: "t14", type: "EXPENSE", category: "GROCERIES", amount: 1350, merchant: "ВкусВилл", date: daysAgo(13) },
  { id: "t15", type: "EXPENSE", category: "DINING", amount: 540, merchant: "Шоколадница", date: daysAgo(14) },
  { id: "t16", type: "EXPENSE", category: "TRANSPORT", amount: 460, merchant: "Яндекс.Такси", date: daysAgo(15) },
  { id: "t17", type: "EXPENSE", category: "SHOPPING", amount: 1100, merchant: "Ozon", date: daysAgo(16) },
  { id: "t18", type: "EXPENSE", category: "SUBSCRIPTIONS", amount: 149, merchant: "Яндекс 360", date: daysAgo(17) },
  { id: "t19", type: "EXPENSE", category: "SAVINGS", amount: 5000, merchant: "Подушка безопасности", date: daysAgo(2) },
  { id: "t20", type: "EXPENSE", category: "ENTERTAINMENT", amount: 370, merchant: "Steam", date: daysAgo(19) },
];

export const demoAchievements: Achievement[] = [
  { id: "a1", title: "Первый шаг", description: "Добавили свой первый долг", emoji: "👣", category: "MILESTONE", xp: 50, unlocked: true, unlockedAt: daysAgo(96), progress: 1 },
  { id: "a2", title: "Архитектор бюджета", description: "Составили свой первый бюджет", emoji: "🧱", category: "MILESTONE", xp: 75, unlocked: true, unlockedAt: daysAgo(80), progress: 1 },
  { id: "a3", title: "Серия 7 дней", description: "Заходили 7 дней подряд", emoji: "🔥", category: "STREAK", xp: 100, unlocked: true, unlockedAt: daysAgo(40), progress: 1 },
  { id: "a4", title: "Истребитель долгов I", description: "Погасили первые 20 000 ₽", emoji: "⚔️", category: "DEBT", xp: 150, unlocked: true, unlockedAt: daysAgo(30), progress: 1 },
  { id: "a5", title: "Книжный червь", description: "Прочитали 10 карточек в ленте", emoji: "📚", category: "LEARNING", xp: 80, unlocked: true, unlockedAt: daysAgo(20), progress: 1 },
  { id: "a6", title: "Копилка", description: "Достигли первого этапа накоплений", emoji: "🏦", category: "SAVINGS", xp: 120, unlocked: true, unlockedAt: daysAgo(15), progress: 1 },
  { id: "a7", title: "Серия 30 дней", description: "Целый месяц без пропусков", emoji: "🌟", category: "STREAK", xp: 250, unlocked: false, progress: 0.4 },
  { id: "a8", title: "Гроза кредиток", description: "Полностью закрыть кредитную карту", emoji: "💳", category: "DEBT", xp: 300, unlocked: false, progress: 0.35 },
  { id: "a9", title: "Половина пути", description: "Сократить общий долг вдвое", emoji: "🪓", category: "DEBT", xp: 400, unlocked: false, progress: 0.28 },
  { id: "a10", title: "Подушка готова", description: "Полностью собрать подушку безопасности", emoji: "🛟", category: "SAVINGS", xp: 500, unlocked: false, progress: 0.27 },
  { id: "a11", title: "Инвестор", description: "Накопить 200 000 ₽ в инвестициях", emoji: "📈", category: "SAVINGS", xp: 600, unlocked: false, progress: 0.32 },
  { id: "a12", title: "Без долгов", description: "Закрыть все долги до последнего рубля", emoji: "🏆", category: "DEBT", xp: 1000, unlocked: false, progress: 0.18 },
];

export const demoFeed: FeedItem[] = [
  { id: "f1", kind: "TIP", title: "Сначала заплати себе", body: "Настройте автоперевод на накопления в день зарплаты — раньше, чем успеете потратить. Относитесь к накоплениям как к обязательному платежу.", readMinutes: 1, accent: "from-emerald-500 to-teal-600", liked: false, saved: false, likes: 1284 },
  { id: "f2", kind: "BOOK", title: "Эффект латте", body: "Из книги «Автоматический миллионер»: маленькие ежедневные траты тихо складываются. Кофе за 200 ₽ каждый день — это ~73 000 ₽ в год; под 7% годовых за десять лет выйдет больше 1 000 000 ₽.", author: "Дэвид Бах", source: "Автоматический миллионер", readMinutes: 2, accent: "from-amber-500 to-orange-600", liked: true, saved: true, likes: 980 },
  { id: "f3", kind: "MINDSET", title: "Долг — это занятый стресс", body: "Вы не «плохо обращаетесь с деньгами» — просто система работает против вас. Поменяйте систему, и поведение подтянется.", readMinutes: 1, accent: "from-violet-500 to-fuchsia-600", liked: false, saved: false, likes: 2310 },
  { id: "f4", kind: "INVESTING", title: "Время в рынке", body: "Невозможно угадать момент входа, но именно время *в* рынке делает основную работу. Благодаря сложному проценту регулярность важнее тайминга. (Делайте собственный анализ.)", readMinutes: 2, accent: "from-sky-500 to-blue-600", liked: false, saved: false, likes: 1540 },
  { id: "f5", kind: "CHALLENGE", title: "Правило 24 часов", body: "Хотите купить что-то необязательное? Подождите 24 часа. Большинство импульсивных желаний проходит — а то, что осталось, скорее всего, того стоит.", readMinutes: 1, accent: "from-rose-500 to-pink-600", liked: false, saved: false, likes: 760 },
  { id: "f6", kind: "TIP", title: "Математика «Лавины»", body: "Гасить долг с самой высокой ставкой выгоднее всего. Карта под 30% стоит вам куда дороже за каждый рубль, чем кредит под 10% — добивайте её первой.", readMinutes: 2, accent: "from-emerald-500 to-green-700", liked: false, saved: false, likes: 1102 },
  { id: "f7", kind: "BOOK", title: "Сделай это автоматическим", body: "Из книги «Я научу тебя быть богатым»: сила воли подводит, системы — нет. Автоматизируйте платежи, накопления и инвестиции, чтобы правильное происходило по умолчанию.", author: "Рамит Сети", source: "Я научу тебя быть богатым", readMinutes: 2, accent: "from-indigo-500 to-violet-600", liked: false, saved: false, likes: 1670 },
  { id: "f8", kind: "MINDSET", title: "Меньше сравнивай — больше строй", body: "Соцсети показывают лучшие моменты, а не баланс счёта. Бегите свою гонку — единственное сравнение, которое важно: вы против себя месяц назад.", readMinutes: 1, accent: "from-teal-500 to-cyan-600", liked: false, saved: false, likes: 2040 },
  { id: "f9", kind: "INVESTING", title: "Подушка раньше инвестиций", body: "Сначала соберите денежную подушку. Инвестировать без страховки — значит рисковать продать в худший момент, когда жизнь подкинет сюрприз.", readMinutes: 1, accent: "from-amber-500 to-yellow-600", liked: false, saved: false, likes: 890 },
  { id: "f10", kind: "TIP", title: "Округляй, чтобы гасить долг", body: "Округляйте каждую покупку до ближайших 100 ₽ и переводите разницу на приоритетный долг. Незаметно — и быстро складывается.", readMinutes: 1, accent: "from-fuchsia-500 to-purple-600", liked: false, saved: false, likes: 654 },
];

export const demoNotifications: AppNotification[] = [
  { id: "n1", kind: "WARNING", title: "Платёж через 3 дня", body: "Минимальный платёж 650 ₽ по карте Тинькофф нужно внести до 5-го числа.", date: daysAgo(0), read: false },
  { id: "n2", kind: "SUCCESS", title: "Достигнут этап 🎉", body: "Ваша «Подушка безопасности» только что преодолела первые 20 000 ₽!", date: daysAgo(1), read: false },
  { id: "n3", kind: "MOTIVATION", title: "Серия жива 🔥", body: "12 дней подряд. Загляните завтра, чтобы не прерывать серию.", date: daysAgo(1), read: true },
  { id: "n4", kind: "INFO", title: "Новая идея по стратегии", body: "Переход на метод «Лавины» может сэкономить вам ~12 000 ₽ на процентах.", date: daysAgo(2), read: true },
];

export const demoStreak: Streak = {
  current: 12,
  longest: 21,
  lastCheckIn: daysAgo(0),
  history: Array.from({ length: 12 }, (_, i) => daysAgo(i)),
};

/** Cash currently saved across all goals — used by the score + dashboard. */
export const demoSavings = demoGoals.reduce((s, g) => s + g.currentAmount, 0);
