import {
  LayoutDashboard,
  Swords,
  Newspaper,
  Sparkles,
  PieChart,
  Target,
  Trophy,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Show in the compact mobile bottom bar. */
  primary?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Главная", icon: LayoutDashboard, primary: true },
  { href: "/debts", label: "Долги", icon: Swords, primary: true },
  { href: "/coach", label: "Коуч", icon: Sparkles, primary: true },
  { href: "/feed", label: "Лента", icon: Newspaper, primary: true },
  { href: "/goals", label: "Цели", icon: Target, primary: true },
  { href: "/analytics", label: "Аналитика", icon: PieChart },
  { href: "/simulator", label: "Симулятор", icon: TrendingUp },
  { href: "/achievements", label: "Награды", icon: Trophy },
];

export const PRIMARY_NAV = NAV_ITEMS.filter((i) => i.primary);
