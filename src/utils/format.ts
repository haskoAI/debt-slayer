/** Formatting helpers shared across the app. */

export function formatCurrency(
  amount: number,
  opts: { currency?: string; compact?: boolean; decimals?: boolean } = {},
): string {
  const { currency = "RUB", compact = false, decimals = false } = opts;
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency,
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: decimals ? 2 : 0,
    minimumFractionDigits: decimals ? 2 : 0,
  }).format(amount);
}

export function formatNumber(value: number, compact = false): string {
  return new Intl.NumberFormat("ru-RU", {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatDate(date: string | Date, style: "short" | "long" | "month" = "short"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  if (style === "month") {
    return d.toLocaleDateString("ru-RU", { month: "short", year: "numeric" });
  }
  return d.toLocaleDateString("ru-RU", {
    month: "short",
    day: "numeric",
    year: style === "long" ? "numeric" : undefined,
  });
}

/** Russian plural picker: plural(n, ["минута","минуты","минут"]). */
function plural(n: number, forms: [string, string, string]): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

/** "2 года", "8 месяцев" — human friendly distance from today. */
export function formatTimeUntil(date: string | Date): string {
  const target = typeof date === "string" ? new Date(date) : date;
  const months = Math.max(0, Math.round((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30.44)));
  if (months < 1) return "в этом месяце";
  if (months < 12) return `${months} ${plural(months, ["месяц", "месяца", "месяцев"])}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem === 0
    ? `${years} ${plural(years, ["год", "года", "лет"])}`
    : `${years} г ${rem} мес`;
}

export function relativeTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "только что";
  if (mins < 60) return `${mins} мин назад`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} ч назад`;
  const days = Math.round(hrs / 24);
  if (days < 7) return `${days} ${plural(days, ["день", "дня", "дней"])} назад`;
  return formatDate(d);
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
