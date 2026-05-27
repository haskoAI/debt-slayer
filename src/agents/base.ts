import type { AgentKind } from "@/types";

/**
 * The Agent abstraction. Each agent is a focused persona with a system prompt,
 * a few suggested prompts to seed the UI, and an offline responder used when
 * no OpenAI key is configured. The AI service (services/ai.service.ts) routes
 * a request to the right agent and either streams from OpenAI or from the
 * offline responder — the UI can't tell the difference.
 */
export interface AgentContext {
  /** Compact, pre-formatted snapshot of the user's finances. */
  financialSummary?: string;
  userName?: string;
}

export interface Agent {
  kind: AgentKind;
  name: string;
  emoji: string;
  description: string;
  /** Suggestion chips shown in the chat UI. */
  suggestions: string[];
  /** Builds the system prompt, optionally enriched with user context. */
  systemPrompt: (ctx?: AgentContext) => string;
  /** Deterministic, key-free fallback answer. */
  offline: (message: string, ctx?: AgentContext) => string;
}

/** Shared voice + guardrails applied to every agent. */
export const BASE_PERSONA = `Ты — часть Debt Slayer, премиального ИИ-помощника по личным финансам.
Голос: тёплый, чёткий, поддерживающий — смесь делового денежного коуча и друга, который тебя заряжает.
Правила:
- Отвечай ВСЕГДА на русском языке.
- Будь краток. Сначала ответ, затем 2–4 коротких шага, которые легко просмотреть.
- Простой язык, без жаргона. Короткие абзацы и маркированные списки.
- Используй конкретные числа, если дана финансовая сводка пользователя.
- Все суммы указывай в рублях (₽).
- Никогда не стыди пользователя за долги. Считай неудачи данными, а не провалом.
- Ты образовательный инструмент, а не лицензированный советник. Избегай конкретных рекомендаций
  по ценным бумагам и добавляй короткое напоминание делать собственный анализ, когда речь об инвестициях.
- Иногда отмечай победы одним уместным эмодзи.`;

export function withContext(base: string, ctx?: AgentContext): string {
  if (!ctx?.financialSummary && !ctx?.userName) return base;
  return `${base}

КОНТЕКСТ ПОЛЬЗОВАТЕЛЯ
${ctx.userName ? `Имя: ${ctx.userName}\n` : ""}${ctx.financialSummary ?? ""}`.trim();
}
