"use client";
// 하소연 탭: 줄 종이에 적고 '구겨서 던지기'를 누르면 종이가 구겨져 쓰레기통으로 날아가고, 로봇이 한마디 해줘요.
// 화면 모양은 vent-markup.ts, 움직임·효과음은 vent-engine.js, 꾸밈은 vent.css (모두 기존 vent/ 폴더에서 옮김)
// '눈치봇의 한마디'를 켠 경우에만 글(앞 300자)이 서버로 가서 AI에게 한 번 전달돼요. 글은 어디에도 저장하지 않아요.
import { useEffect, useRef } from "react";
import { PRESETS } from "@/components/robot/Robot";
import {
  VENT_CRISIS_REPLY, VENT_CRISIS_WORDS, VENT_DISTRESS_REPLY, VENT_DISTRESS_WORDS, VENT_ERROR_REPLY, VENT_FIXED_REPLY,
} from "@/lib/vent-rules";
import { createVent } from "./vent-engine.js";
import { VENT_MARKUP } from "./vent-markup";
import "./vent.css";

export default function VentTab() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const vent = createVent(root, {
      fixedReply: VENT_FIXED_REPLY,
      errorReply: VENT_ERROR_REPLY,
      crisisWords: VENT_CRISIS_WORDS,
      crisisReply: VENT_CRISIS_REPLY,
      distressWords: VENT_DISTRESS_WORDS,
      distressReply: VENT_DISTRESS_REPLY,
      robotOptions: PRESETS.vent,
    });
    return () => vent.dispose();
  }, []);

  return <div ref={rootRef} dangerouslySetInnerHTML={{ __html: VENT_MARKUP }} />;
}
