import type { AgentKind } from "@/types";
import type { Agent } from "./base";
import { financialCoachAgent } from "./financial-coach.agent";
import { debtStrategyAgent } from "./debt-strategy.agent";
import { spendingAnalysisAgent } from "./spending-analysis.agent";
import { motivationAgent } from "./motivation.agent";

export * from "./base";

export const AGENTS: Record<AgentKind, Agent> = {
  coach: financialCoachAgent,
  debt: debtStrategyAgent,
  spending: spendingAnalysisAgent,
  motivation: motivationAgent,
};

export const AGENT_LIST: Agent[] = [
  financialCoachAgent,
  debtStrategyAgent,
  spendingAnalysisAgent,
  motivationAgent,
];

export function getAgent(kind: AgentKind = "coach"): Agent {
  return AGENTS[kind] ?? financialCoachAgent;
}

/**
 * Lightweight router: pick the most relevant agent from a free-text message.
 * Used when the UI sends a message without an explicit agent selection.
 */
export function routeAgent(message: string): AgentKind {
  const m = message.toLowerCase();
  if (/(долг|погас|кредит|ставк|процент|снежн|лавин|рассрочк|ипотек|объедин|рефинанс|debt|payoff|snowball|avalanche|loan|interest)/.test(m)) return "debt";
  if (/(трат|расход|подписк|категори|кафе|ресторан|еда|еды|чек|выписк|spend|budget leak|subscription|dining|expense)/.test(m)) return "spending";
  if (/(брос|сдат|устал|мотивац|подбодр|зачем|не могу|пропуст|give up|quit|motivat|hype|tired)/.test(m)) return "motivation";
  return "coach";
}
