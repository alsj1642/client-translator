"use client";
// '번역하기' 버튼 위 작은 로봇 (기존 buddy/buddy.js를 옮김)
// - 평소엔 '번역하기' 글자 바로 왼쪽에 앉아 있음 (머리는 버튼 위로 튀어나오고, 버튼 아래로 삐져나온 부분은 잘라냄)
// - 결과가 나오면 '번역 결과' 제목 아래 자리로 옮겨 앉음 (옆에 요약 말풍선)
// - 고개는 고정, 눈만 마우스를 따라감. 누르면 '하트' 표정으로 점프
// - 표정: 평소 '기본', 번역 중 '생각 중', 결과 '정중', 오류(빈 입력 포함) '오류'
// 로봇을 버튼 안에 넣으면 로봇을 눌러도 번역이 시작되므로, 화면 위에 따로 띄우고 매 순간 버튼 위치에 맞춰 겹쳐 그려요.
// 로봇 위가 아닌 빈 곳의 클릭은 아래 버튼으로 그대로 통과해요.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Robot, { type RobotExpression, type RobotHandle } from "@/components/robot/Robot";

export type TranslateStatus = "idle" | "loading" | "result" | "error";

const FACES: Record<TranslateStatus, RobotExpression> = {
  idle: "기본",
  loading: "생각 중",
  result: "정중",
  error: "오류",
};
const SEAT = {
  size: 200, // 로봇 그림 크기(px). 로봇은 그림 가운데 절반쯤을 차지함
  beforeText: 45, // '번역하기' 글자 왼쪽 끝에서 로봇 가운데까지(px)
  beforeTextMobile: 56, // 휴대폰(720px 이하): 로봇과 글자를 붙여 한 묶음으로
  drop: 0.74, // 버튼 아래 끝에 맞출 그림 높이 비율. 작을수록 로봇이 위로 튀어나옴
};

type Props = {
  status: TranslateStatus;
  active: boolean; // 번역 탭을 보고 있는지 (하소연 탭이면 숨김)
  button: React.RefObject<HTMLButtonElement | null>;
  label: React.RefObject<HTMLSpanElement | null>; // 버튼 안 '번역하기' 글자
  spot: React.RefObject<HTMLDivElement | null>; // 결과 화면의 로봇 자리
  onReady?: () => void;
};

export default function Buddy({ status, active, button, label, spot, onReady }: Props) {
  const slotRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<RobotHandle | null>(null);
  const [mounted, setMounted] = useState(false);
  const live = useRef({ status, active });
  live.current = { status, active };

  useEffect(() => setMounted(true), []);

  // 매 순간 자리 맞추기 (스크롤하면 같이 움직임)
  useEffect(() => {
    if (!mounted) return;
    const slot = slotRef.current;
    if (!slot) return;
    let raf = 0;
    const sheet = () => document.getElementById("translate");
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const { status: s, active: a } = live.current;
      const spotEl = s === "result" ? spot.current : null;
      const btnEl = button.current;
      const seat = (spotEl ?? btnEl)?.getBoundingClientRect();
      // 입력 화면이 나타나는 정도와 같게 (박스가 거의 다 차야 보임)
      const grow = parseFloat(sheet()?.style.getPropertyValue("--sheet") || "0") || 0;
      const show = a && robotRef.current && seat?.width ? Math.min(1, Math.max(0, (grow - 0.6) * 2.5)) : 0;
      slot.style.display = show > 0 ? "block" : "none";
      slot.style.opacity = String(show);
      if (!show || !seat) return;

      const mobile = innerWidth <= 720;
      const size = spotEl && mobile ? SEAT.size * 0.7 : SEAT.size; // 휴대폰 결과 자리는 조금 작게
      slot.style.width = slot.style.height = `${size}px`;
      if (spotEl) {
        slot.style.left = `${seat.left + seat.width / 2 - size / 2}px`;
        slot.style.top = `${seat.top + seat.height / 2 - size / 2}px`;
        slot.style.clipPath = "none";
      } else {
        // '번역하기' 글자 왼쪽 끝 바로 왼쪽에 앉음
        let textLeft = seat.left + seat.width / 2;
        if (label.current) {
          const range = document.createRange();
          range.selectNodeContents(label.current);
          textLeft = range.getBoundingClientRect().left;
        }
        const gap = mobile ? SEAT.beforeTextMobile : SEAT.beforeText;
        slot.style.left = `${textLeft - gap - SEAT.size / 2}px`;
        slot.style.top = `${seat.bottom - SEAT.size * SEAT.drop}px`;
        // 버튼 아래로 삐져나온 부분(바닥 그림자)은 잘라서 버튼 안에 앉은 것처럼
        slot.style.clipPath = `inset(0 0 ${(1 - SEAT.drop) * 100}% 0)`;
      }
    };
    raf = requestAnimationFrame(tick);

    // 마우스가 로봇 위에 있을 때만 로봇이 클릭을 받음. 입력 화면이 아직 흐릿하면 로봇도 누를 수 없음
    const onPointerMove = (e: PointerEvent) => {
      const ready = sheet()?.hasAttribute("data-ready");
      const robot = robotRef.current;
      if (robot) slot.style.pointerEvents = ready && robot.hits(e) ? "auto" : "none";
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [mounted, button, label, spot]);

  if (!mounted) return null;
  return createPortal(
    <div
      ref={slotRef}
      style={{ position: "fixed", zIndex: 50, width: SEAT.size, height: SEAT.size, display: "none", pointerEvents: "none", cursor: "pointer" }}
    >
      <Robot
        preset="buddy"
        expression={FACES[status]}
        ref={robotRef}
        style={{ width: "100%", height: "100%" }}
        onReady={onReady}
      />
    </div>,
    document.body,
  );
}
