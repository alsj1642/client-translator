// 카드 나누기·요약 규칙이 기존 파이썬(app.py)과 똑같이 나오는지 확인합니다.
// fixtures-python.json = 저장소 results/ 폴더의 실제 AI 답변 135개를 기존 파이썬 코드로 나눈 결과
// 실행: web 폴더에서 npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { splitSections, summarize, isNone } from "../lib/translate.ts";
import { VENT_CRISIS_WORDS, VENT_DISTRESS_WORDS, hasAny, firstChars } from "../lib/vent-rules.ts";

const cases: { text: string; sections: string[] | null; summary: string | null }[] = JSON.parse(
  readFileSync(new URL("./fixtures-python.json", import.meta.url), "utf-8"),
);

test("실제 AI 답변 135개: 카드 나누기가 파이썬과 같음", () => {
  assert.ok(cases.length > 100);
  for (const c of cases) assert.deepEqual(splitSections(c.text), c.sections, c.text.slice(0, 60));
});

test("실제 AI 답변: 로봇 말풍선 요약이 파이썬과 같음", () => {
  for (const c of cases) if (c.sections) assert.equal(summarize(c.sections), c.summary);
});

test("4장으로 안 나뉘는 답(너무 짧음·개인정보 안내)은 null", () => {
  assert.equal(splitSections("내용이 너무 짧아서 뜻을 짐작하기 어려워요."), null);
  assert.equal(splitSections("1. 해석\n뜻\n2. 충돌하는 요구\n없음"), null);
});

test("'없음'은 따옴표가 붙어도 없음", () => {
  assert.ok(isNone('"없음"'));
  assert.ok(isNone("  없음 "));
  assert.ok(!isNone("없음은 아니에요"));
});

test("하소연 안전 단어: 위기·걱정은 잡고, 흔한 표현은 안 잡음", () => {
  assert.ok(hasAny("요즘 진짜 죽고 싶어요", VENT_CRISIS_WORDS));
  assert.ok(hasAny("며칠째 잠도 못 잤어요", VENT_DISTRESS_WORDS));
  assert.ok(!hasAny("짜증나 죽겠네 진짜", VENT_CRISIS_WORDS));
  assert.ok(!hasAny("목숨 걸고 수정했는데", VENT_CRISIS_WORDS));
});

test("앞 n자 자르기는 이모지를 반으로 자르지 않음", () => {
  assert.equal(firstChars("가나👀다", 3), "가나👀");
});
