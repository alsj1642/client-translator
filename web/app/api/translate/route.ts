// 번역 탭의 서버 쪽 창구: 화면이 피드백을 보내면 AI에게 묻고, 카드 4장으로 나눠서 돌려줍니다.
// 응답 모양
//  - 성공(카드 4장): { kind: "result", sections: [4개], summary, model, promptFile }
//  - 성공(안내 한 장: 너무 짧음·개인정보 등 4장으로 안 나뉘는 답): { kind: "notice", text }
//  - 실패: { error: 쉬운 안내 문구 }  (오류 원문·키 값은 절대 보내지 않음)
import { NextResponse } from "next/server";
import { askAi, loadApiKey, loadPrompt } from "@/lib/ai.ts";
import { MODEL_NAME, PROMPT_FILE, TRANSLATE_MAX_CHARS } from "@/lib/config.ts";
import { splitSections, summarize } from "@/lib/translate.ts";

export const runtime = "nodejs";
export const maxDuration = 60;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let feedback = "";
  try {
    const body = await request.json();
    feedback = String(body?.feedback ?? "").trim();
  } catch {
    return fail("요청을 읽지 못했어요. 새로고침 후 다시 시도해주세요.", 400);
  }

  // 1) 입력이 비어 있으면 AI를 부르지 않고 안내만
  if (!feedback) return fail("눈치챌 문장이 아직 없어요. 피드백을 입력해주세요.", 400);
  if (Array.from(feedback).length > TRANSLATE_MAX_CHARS)
    return fail(`피드백이 너무 길어요. ${TRANSLATE_MAX_CHARS}자 안으로 줄여서 넣어주세요.`, 400);

  // 2) API 키 확인
  const apiKey = loadApiKey();
  if (!apiKey)
    return fail(
      "API 키가 아직 없어요. 내 컴퓨터라면 web/.env.local 파일에, 배포 사이트라면 Vercel 환경변수에 OPENAI_API_KEY를 넣어주세요.",
      500,
    );

  // 3) 프롬프트 파일 확인
  const systemPrompt = await loadPrompt(PROMPT_FILE);
  if (!systemPrompt) return fail(`프롬프트 파일(${PROMPT_FILE})을 찾을 수 없어요. 파일 이름과 위치를 확인해주세요.`, 500);

  // 4) AI 호출
  const { text, error } = await askAi(apiKey, systemPrompt, feedback);
  if (error) return fail(error, 502);

  // 5) 카드 4장으로 나누기 (안 나뉘면 안내 한 장)
  const sections = splitSections(text ?? "");
  if (!sections) return NextResponse.json({ kind: "notice", text: text ?? "" });
  return NextResponse.json({
    kind: "result",
    sections,
    summary: summarize(sections),
    model: MODEL_NAME,
    promptFile: PROMPT_FILE,
  });
}
