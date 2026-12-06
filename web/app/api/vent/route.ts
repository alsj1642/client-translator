// 하소연 탭의 서버 쪽 창구: '눈치봇의 한마디'가 켜져 있을 때만 화면이 글(앞 300자)과 말투를 보냅니다.
// 응답: { text: 로봇 한마디, face: 로봇 표정 }. 실패해도 항상 한마디(안내 문구)를 돌려줘요. 글은 저장하지 않아요.
import { NextResponse } from "next/server";
import { ventReply } from "@/lib/vent.ts";
import { VENT_ERROR_REPLY } from "@/lib/vent-rules.ts";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json(await ventReply(body ?? {}));
  } catch {
    return NextResponse.json({ text: VENT_ERROR_REPLY, face: "오류" });
  }
}
