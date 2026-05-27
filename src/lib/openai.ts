import OpenAI from "openai";
import { env, hasOpenAI } from "@/lib/env";

let client: OpenAI | null = null;

/** Lazily construct a single OpenAI client. Null in demo mode. */
export function getOpenAI(): OpenAI | null {
  if (!hasOpenAI) return null;
  if (!client) {
    client = new OpenAI({
      apiKey: env.openaiApiKey,
      baseURL: env.openaiBaseUrl,
    });
  }
  return client;
}

export const OPENAI_MODEL = env.openaiModel;
