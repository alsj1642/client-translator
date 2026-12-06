// 서버에서만 쓰는 코드: API 키 읽기, 프롬프트 읽기, OpenAI 호출
// (이 파일은 화면 쪽으로 보내지지 않아요. 키는 브라우저에 절대 나가지 않습니다.)
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import OpenAI from "openai";
import { MODEL_NAME } from "./config.ts";

/** OPENAI_API_KEY를 읽어옵니다. 내 컴퓨터는 web/.env.local, 배포 사이트는 Vercel 환경변수. 없으면 null */
export function loadApiKey(): string | null {
  const key = (process.env.OPENAI_API_KEY ?? "").trim();
  return key || null;
}

/** web/prompts/ 안의 프롬프트 파일을 읽어옵니다. 없으면 null */
export async function loadPrompt(fileName: string): Promise<string | null> {
  try {
    const text = await readFile(join(process.cwd(), "prompts", fileName), "utf-8");
    return text.trim() || null;
  } catch {
    return null;
  }
}

export type AiResult = { text: string; error?: undefined } | { text?: undefined; error: string };

/**
 * AI를 호출합니다. 성공하면 { text }, 실패하면 { error: 쉬운 안내 문구 }.
 * 오류 원문은 돌려주지 않아요. (키 값이 섞여 나올 수 있기 때문)
 * maxTokens를 주면 AI 답의 최대 길이를 그만큼으로 막습니다 (토큰 아끼기).
 */
export async function askAi(
  apiKey: string,
  systemPrompt: string,
  userText: string,
  maxTokens?: number,
): Promise<AiResult> {
  try {
    const client = new OpenAI({ apiKey, timeout: 45_000, maxRetries: 1 });
    const response = await client.chat.completions.create({
      model: MODEL_NAME,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userText },
      ],
      ...(maxTokens ? { max_completion_tokens: maxTokens } : {}),
    });
    return { text: response.choices[0]?.message?.content ?? "" };
  } catch (e) {
    return { error: friendlyError(e) };
  }
}

function friendlyError(e: unknown): string {
  // 시간 초과는 연결 오류의 한 종류라서 먼저 확인해요.
  if (e instanceof OpenAI.APIConnectionTimeoutError) return "응답이 너무 오래 걸려요. 잠시 후 다시 시도해주세요.";
  if (e instanceof OpenAI.AuthenticationError)
    return "API 키가 올바르지 않아요. OPENAI_API_KEY 값(내 컴퓨터는 web/.env.local, 배포 사이트는 Vercel 환경변수)을 다시 확인해주세요.";
  if (e instanceof OpenAI.NotFoundError)
    return `모델 '${MODEL_NAME}'을(를) 찾을 수 없어요. web/lib/config.ts의 MODEL_NAME을 확인해주세요.`;
  if (e instanceof OpenAI.RateLimitError)
    return "사용량 한도에 걸렸거나 크레딧이 부족해요. 잠시 후 다시 시도하거나 OpenAI 결제 상태를 확인해주세요.";
  if (e instanceof OpenAI.APIConnectionError) return "OpenAI 서버에 연결하지 못했어요. 잠시 후 다시 시도해주세요.";
  return "앗, 눈치가 잠깐 꺼졌어요. 잠시 후 다시 시도해주세요.";
}
