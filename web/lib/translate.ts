// 번역 결과를 카드 4장으로 나누고, 로봇 말풍선 요약을 만드는 규칙 (기존 app.py와 같은 규칙)
// 서버와 화면 양쪽에서 쓸 수 있도록 다른 라이브러리를 쓰지 않아요.

// 결과 카드 4개의 제목 (프롬프트의 [출력 형식] 순서와 같아야 합니다)
export const SECTION_TITLES = ["해석", "충돌하는 요구", "되물을 질문 후보", "회신 초안"] as const;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * AI 답변을 4개 카드로 나눕니다.
 * "1. 해석:" 같은 제목을 찾아서 자르고, 4개를 모두 찾지 못하면 null.
 * (예: 입력이 너무 짧아서 AI가 '더 자세히 알려달라'고만 답한 경우)
 */
export function splitSections(text: string): string[] | null {
  const titles = SECTION_TITLES.map(escapeRe).join("|");
  const pattern = new RegExp(`^[#>\\s*]*([1-4])\\s*[.)]\\s*\\**\\s*(${titles})\\s*\\**\\s*[:：]?\\s*\\**`, "gm");
  const matches = [...text.matchAll(pattern)];
  const found = new Map<string, string>();
  matches.forEach((m, i) => {
    const start = (m.index ?? 0) + m[0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? text.length) : text.length;
    if (!found.has(m[2])) found.set(m[2], text.slice(start, end).trim());
  });
  if (found.size !== SECTION_TITLES.length) return null;
  return SECTION_TITLES.map((t) => found.get(t) ?? "");
}

const KOREAN_COUNTS = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const say = (n: number) => (n < KOREAN_COUNTS.length ? KOREAN_COUNTS[n] : String(n));

/** 항목 개수: 글머리(-, *, 1.)가 붙은 줄 수 → 없으면 줄 수. bySentence면 한 줄짜리 글은 문장 수 */
export function countItems(text: string, bySentence = false): number {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  const bullets = lines.filter((l) => /^\s*([-*•]|\d+[.)])\s/.test(l));
  if (bullets.length) return bullets.length;
  if (lines.length === 1 && bySentence) return lines[0].trim().split(/(?<=[.!?])\s+/).length;
  return lines.length;
}

/** '없음'인지 확인 (따옴표나 공백이 붙어 와도) */
export function isNone(text: string): boolean {
  return text.trim().replace(/^"+|"+$/g, "").trim() === "없음";
}

/**
 * 로봇 말풍선에 넣을 짧은 요약. AI를 한 번 더 부르지 않고 결과에서 개수만 셉니다.
 * 예) "번역을 마쳤어요. 해석은 세 가지, 부딪히는 요구는 한 건이에요."
 */
export function summarize(sections: string[]): string {
  const meanings = Math.max(1, countItems(sections[0], true));
  const conflictText = isNone(sections[1])
    ? "부딪히는 요구는 없어요."
    : `부딪히는 요구는 ${say(Math.max(1, countItems(sections[1].trim().replace(/^"+|"+$/g, "").trim())))} 건이에요.`;
  return `번역을 마쳤어요. 해석은 ${say(meanings)} 가지, ${conflictText}`;
}
