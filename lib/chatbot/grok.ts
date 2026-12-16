import { ProxyAgent } from "undici";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/config";
import type { PortfolioKnowledge } from "./knowledge";
import { buildSystemInstruction } from "./prompt";
import type { ChatApiMessage, ChatReplyResult } from "./types";

const DEFAULT_GROK_MODEL = "openai/gpt-oss-120b";
const GROK_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const REQUEST_TIMEOUT_MS = 30_000;

let proxyAgent: ProxyAgent | undefined;

function getProxyAgent(): ProxyAgent | undefined {
  const proxy = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
  if (!proxy) return undefined;

  proxyAgent ??= new ProxyAgent(proxy);
  return proxyAgent;
}

type GrokResponse = {
  choices?: Array<{ message?: { content?: string | null } }>;
};

/**
 * @description Calls Groq (key stored as GROK_API_KEY) from the server only; the key
 * is sent in the Authorization header and never logged.
 * @param messages The validated conversation.
 * @param knowledge The published portfolio knowledge.
 * @param locale Interface locale the answer must be written in.
 * @returns The generated answer or a safe failure reason.
 */
export async function generateGrokReply(
  messages: ChatApiMessage[],
  knowledge: PortfolioKnowledge,
  locale: Locale = DEFAULT_LOCALE,
): Promise<ChatReplyResult> {
  const apiKey = process.env.GROK_API_KEY?.trim();

  if (!apiKey) {
    return { ok: false, reason: "not_configured" };
  }

  const dispatcher = getProxyAgent();

  try {
    const options: RequestInit & { dispatcher?: ProxyAgent } = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.GROK_MODEL?.trim() || DEFAULT_GROK_MODEL,
        messages: [
          { role: "system", content: buildSystemInstruction(knowledge, locale) },
          ...messages.map(({ role, content }) => ({ role, content })),
        ],
        temperature: 0.35,
        top_p: 0.9,
        max_tokens: 900,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      ...(dispatcher ? { dispatcher } : {}),
    };

    const response = await fetch(GROK_ENDPOINT, options);

    if (!response.ok) {
      console.error(`[chatbot] Grok request failed (${response.status})`);

      return {
        ok: false,
        reason: response.status === 429 || response.status === 503 ? "busy" : "failed",
      };
    }

    const data = (await response.json()) as GrokResponse;
    const text = data.choices?.[0]?.message?.content?.trim();

    if (!text) {
      console.error("[chatbot] Grok returned no text.");
      return { ok: false, reason: "failed" };
    }

    return { ok: true, text };
  } catch (error) {
    console.error(
      `[chatbot] Grok request threw: ${error instanceof Error ? error.message : String(error)}`,
    );

    return { ok: false, reason: "failed" };
  }
}
