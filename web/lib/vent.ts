// 하소연 글을 받아 로봇 한마디를 만듭니다 (서버 전용). AI는 한 번만, 짧게 부릅니다. 글은 어디에도 저장하지 않아요.
import "server-only";
import { askAi, loadApiKey, loadPrompt } from "./ai.ts";
import { VENT_PROMPT_FILE } from "./config.ts";
import {
  VENT_CRISIS_REPLY, VENT_CRISIS_WORDS, VENT_DISTRESS_REPLY, VENT_DISTRESS_WORDS, VENT_ERROR_REPLY,
  VENT_FIXED_REPLY, VENT_MAX_CHARS, VENT_MAX_TOKENS, VENT_TONES, firstChars, hasAny,
  type VentReply, type VentTone,
} from "./vent-rules.ts";

export async function ventReply(payload: { text?: unknown; tone?: unknown; distress?: unknown }): Promise<VentReply> {
  const text = firstChars(String(payload.text ?? "").trim(), VENT_MAX_CHARS);
  let tone: VentTone | "걱정" = VENT_TONES.includes(payload.tone as VentTone) ? (payload.tone as VentTone) : VENT_TONES[0];
  if (!text) return { text: VENT_FIXED_REPLY, face: "정중" };

  // 안전장치 (화면에서도 먼저 걸러서 보통은 여기까지 오지 않음)
  if (hasAny(text, VENT_CRISIS_WORDS)) return { text: VENT_CRISIS_REPLY, face: "기본" };
  const distress = Boolean(payload.distress) || hasAny(text, VENT_DISTRESS_WORDS);
  if (distress) tone = "걱정";
  const fallback: VentReply = distress
    ? { text: VENT_DISTRESS_REPLY, face: "기본" }
    : { text: VENT_ERROR_REPLY, face: "오류" };

  const apiKey = loadApiKey();
  const systemPrompt = await loadPrompt(VENT_PROMPT_FILE);
  if (!apiKey || !systemPrompt) return fallback;

  const { text: reply, error } = await askAi(apiKey, systemPrompt, `말투: ${tone}\n하소연: ${text}`, VENT_MAX_TOKENS);
  const lines = (reply ?? "")
    .split(/\r?\n/)
    .map((l) => l.trim().replace(/^"+|"+$/g, ""))
    .filter((l) => l.trim());
  if (error || !lines.length) return fallback;
  // '걱정' 말투면 웃거나 발끈한 표정 대신 평소 표정
  return { text: firstChars(lines.join(" "), 160), face: distress ? "기본" : (tone as VentTone) };
}
