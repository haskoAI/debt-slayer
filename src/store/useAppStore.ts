"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Achievement,
  AppNotification,
  ChatMessage,
  Debt,
  FeedItem,
  Goal,
  Streak,
  Transaction,
  UserProfile,
} from "@/types";
import {
  demoAchievements,
  demoDebts,
  demoFeed,
  demoGoals,
  demoNotifications,
  demoProfile,
  demoStreak,
  demoTransactions,
} from "@/lib/demo";

const uid = () => Math.random().toString(36).slice(2, 10);
const today = () => new Date().toISOString().slice(0, 10);

interface AppState {
  hydrated: boolean;
  profile: UserProfile;
  debts: Debt[];
  transactions: Transaction[];
  goals: Goal[];
  achievements: Achievement[];
  feed: FeedItem[];
  notifications: AppNotification[];
  streak: Streak;
  chat: ChatMessage[];

  // Profile / gamification
  setProfile: (patch: Partial<UserProfile>) => void;
  addXp: (amount: number) => void;
  checkIn: () => void;

  // Debts
  addDebt: (debt: Omit<Debt, "id" | "createdAt" | "originalBalance"> & { originalBalance?: number }) => void;
  updateDebt: (id: string, patch: Partial<Debt>) => void;
  removeDebt: (id: string) => void;
  makePayment: (id: string, amount: number) => void;

  // Goals
  addGoal: (goal: Omit<Goal, "id" | "createdAt" | "milestones"> & { milestones?: Goal["milestones"] }) => void;
  updateGoal: (id: string, patch: Partial<Goal>) => void;
  removeGoal: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;

  // Transactions
  addTransaction: (t: Omit<Transaction, "id">) => void;

  // Feed
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;

  // Chat
  pushChat: (msg: ChatMessage) => void;
  updateChat: (id: string, patch: Partial<ChatMessage>) => void;
  clearChat: () => void;

  reset: () => void;
}

const initial = {
  profile: demoProfile,
  debts: demoDebts,
  transactions: demoTransactions,
  goals: demoGoals,
  achievements: demoAchievements,
  feed: demoFeed,
  notifications: demoNotifications,
  streak: demoStreak,
  chat: [] as ChatMessage[],
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      ...initial,

      setProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),

      addXp: (amount) =>
        set((s) => {
          let { xp, xpToNext, level } = s.profile;
          xp += amount;
          while (xp >= xpToNext) {
            xp -= xpToNext;
            level += 1;
            xpToNext = Math.round(xpToNext * 1.25);
          }
          return { profile: { ...s.profile, xp, xpToNext, level } };
        }),

      checkIn: () => {
        const { streak } = get();
        if (streak.lastCheckIn.slice(0, 10) === today()) return; // already checked in
        const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        const continued = streak.lastCheckIn.slice(0, 10) === yesterday;
        const current = continued ? streak.current + 1 : 1;
        set((s) => ({
          streak: {
            current,
            longest: Math.max(streak.longest, current),
            lastCheckIn: new Date().toISOString(),
            history: [new Date().toISOString(), ...s.streak.history].slice(0, 30),
          },
        }));
        get().addXp(20);
      },

      addDebt: (debt) =>
        set((s) => ({
          debts: [
            ...s.debts,
            {
              ...debt,
              originalBalance: debt.originalBalance ?? debt.balance,
              id: uid(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      updateDebt: (id, patch) =>
        set((s) => ({ debts: s.debts.map((d) => (d.id === id ? { ...d, ...patch } : d)) })),

      removeDebt: (id) => set((s) => ({ debts: s.debts.filter((d) => d.id !== id) })),

      makePayment: (id, amount) => {
        set((s) => ({
          debts: s.debts.map((d) =>
            d.id === id ? { ...d, balance: Math.max(0, d.balance - amount) } : d,
          ),
          transactions: [
            {
              id: uid(),
              type: "EXPENSE",
              category: "DEBT_PAYMENT",
              amount,
              merchant: s.debts.find((d) => d.id === id)?.name ?? "Debt payment",
              date: new Date().toISOString(),
            },
            ...s.transactions,
          ],
        }));
        get().addXp(Math.min(100, Math.round(amount / 5)));
      },

      addGoal: (goal) =>
        set((s) => ({
          goals: [
            ...s.goals,
            { ...goal, milestones: goal.milestones ?? [], id: uid(), createdAt: new Date().toISOString() },
          ],
        })),

      updateGoal: (id, patch) =>
        set((s) => ({ goals: s.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)) })),

      removeGoal: (id) => set((s) => ({ goals: s.goals.filter((g) => g.id !== id) })),

      contributeToGoal: (id, amount) => {
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === id
              ? {
                  ...g,
                  currentAmount: g.currentAmount + amount,
                  milestones: g.milestones.map((m) => ({
                    ...m,
                    reached: m.reached || g.currentAmount + amount >= m.amount,
                  })),
                }
              : g,
          ),
          transactions: [
            {
              id: uid(),
              type: "EXPENSE",
              category: "SAVINGS",
              amount,
              merchant: s.goals.find((g) => g.id === id)?.name ?? "Savings",
              date: new Date().toISOString(),
            },
            ...s.transactions,
          ],
        }));
        get().addXp(Math.min(60, Math.round(amount / 5)));
      },

      addTransaction: (t) => set((s) => ({ transactions: [{ ...t, id: uid() }, ...s.transactions] })),

      toggleLike: (id) =>
        set((s) => ({
          feed: s.feed.map((f) =>
            f.id === id ? { ...f, liked: !f.liked, likes: f.likes + (f.liked ? -1 : 1) } : f,
          ),
        })),

      toggleSave: (id) =>
        set((s) => ({ feed: s.feed.map((f) => (f.id === id ? { ...f, saved: !f.saved } : f)) })),

      markNotificationRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

      markAllRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),

      pushChat: (msg) => set((s) => ({ chat: [...s.chat, msg] })),

      updateChat: (id, patch) =>
        set((s) => ({ chat: s.chat.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),

      clearChat: () => set({ chat: [] }),

      reset: () => set({ ...initial }),
    }),
    {
      name: "debt-slayer-store",
      version: 1,
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    },
  ),
);
