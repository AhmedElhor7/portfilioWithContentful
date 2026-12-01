import { NextResponse } from "next/server";
import { generateGrokReply } from "@/lib/chatbot/grok";
import { getPortfolioKnowledge } from "@/lib/chatbot/knowledge";
import { localeFromAcceptLanguage } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getClientKey, isRateLimited } from "@/lib/chatbot/rate-limit";
import { parseChatRequest, readJsonBodyWithLimit } from "@/lib/chatbot/request";
import type { ChatErrorResponse } from "@/lib/chatbot/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 24_000;

function errorResponse(error: string, status: number) {
  return NextResponse.json<ChatErrorResponse>({ error }, { status });
}

/**
 * @description Secure server endpoint for the portfolio assistant. Grok and
 * Contentful credentials never leave the server; the browser only sends the
 * conversation and receives the answer text. The client's `Accept-Language`
 * header selects the reply language, the localized knowledge and the
 * language of the error messages.
 * @param request Incoming chat request.
 * @returns A JSON answer or a visitor-safe error.
 */
export async function POST(request: Request) {
  const locale = localeFromAcceptLanguage(request.headers.get("accept-language"));
  const errors = getDictionary(locale).chatbot.errors;

  if (isRateLimited(getClientKey(request.headers))) {
    return errorResponse(errors.rateLimited, 429);
  }

  // Fast path: reject obviously oversized requests before reading the body.
  // This is not the only guard — `readJsonBodyWithLimit` enforces the same
  // limit against the actual bytes read, since `Content-Length` can be
  // absent (chunked transfer encoding) or understated.
  const contentLength = Number(request.headers.get("content-length") ?? 0);

  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return errorResponse(errors.tooLarge, 413);
  }

  const bodyResult = await readJsonBodyWithLimit(request, MAX_REQUEST_BYTES);

  if (!bodyResult.ok) {
    return errorResponse(
      bodyResult.status === 413 ? errors.tooLarge : errors.badRequest,
      bodyResult.status,
    );
  }

  const parsed = parseChatRequest(bodyResult.body, errors);

  if (!parsed.ok) {
    return errorResponse(parsed.error, 400);
  }

  let knowledge;

  try {
    knowledge = await getPortfolioKnowledge(locale);
  } catch {
    return errorResponse(errors.contentUnavailable, 503);
  }

  const result = await generateGrokReply(parsed.request.messages, knowledge, locale);

  if (!result.ok) {
    if (result.reason === "not_configured") {
      return errorResponse(errors.notConfigured, 503);
    }

    if (result.reason === "busy") {
      return errorResponse(errors.busy, 503);
    }

    return errorResponse(errors.failed, 502);
  }

  return NextResponse.json({ message: result.text });
}
