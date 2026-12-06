"use client";
// 3D 로봇 '눈치봇'을 화면에 붙이는 부품
// - 로봇 코드(robot-character.js)와 Three.js는 무거워서, 글자·버튼이 먼저 뜨고 로봇은 그다음에 불러와요.
// - 로봇을 못 불러오면(오래된 기기, 3D 꺼짐 등) 로봇 자리만 비고 나머지 화면은 그대로예요. (기존과 같음)
// - 화면마다 쓰는 설정은 아래 PRESETS에 모아뒀어요. (기존 hero.js, buddy.js, vent.js와 같은 값)
import { forwardRef, useEffect, useRef, useState } from "react";
import type { RobotExpression, RobotHandle, RobotOptions } from "./robot-character";

export type { RobotExpression, RobotHandle } from "./robot-character";

export const PRESETS = {
  // 메인 소개 영역: 설계도 윤곽선 등장 + 반짝이, 돌려보기, 꾹 눌러 옮기기
  hero: {
    rotate: true, halo: false, intro: true, lineColor: "#8A9099", lineGlow: 1, introPixel: 6,
    sparkle: true, draggable: true,
  },
  // 번역하기 버튼 위 작은 로봇: 고개 고정·눈만 따라봄, 누르면 '하트' 점프
  buddy: { halo: false, turnHead: false, pressFace: "하트" },
  // 하소연 탭 한마디 옆 로봇
  vent: { halo: false },
} satisfies Record<string, RobotOptions>;

type Props = {
  preset: keyof typeof PRESETS;
  expression?: RobotExpression;
  /** 프리셋 위에 덧붙일 옵션 (예: hero의 onReveal) */
  options?: RobotOptions;
  className?: string;
  style?: React.CSSProperties;
  /** 로봇이 다 만들어졌을 때 한 번 */
  onReady?: (robot: RobotHandle) => void;
};

const Robot = forwardRef<RobotHandle | null, Props>(function Robot(
  { preset, expression = "기본", options, className, style, onReady },
  ref,
) {
  const slotRef = useRef<HTMLDivElement>(null);
  const robotRef = useRef<RobotHandle | null>(null);
  const [failed, setFailed] = useState(false);
  // 처음 만들 때의 값만 쓰도록 보관 (다시 그려져도 로봇을 새로 만들지 않게)
  const initial = useRef({ preset, options, onReady });
  // 지금 표정 (로봇을 불러오는 동안 표정이 바뀌어도 다 만들어지면 최신 표정으로)
  const faceRef = useRef(expression);
  faceRef.current = expression;

  // 바깥 화면에 로봇을 넘겨주기 (로봇은 늦게 만들어지므로, 다 만들어진 순간에 넘겨줌)
  const outer = useRef(ref);
  outer.current = ref;
  const share = (robot: RobotHandle | null) => {
    const r = outer.current;
    if (typeof r === "function") r(robot);
    else if (r) r.current = robot;
  };

  useEffect(() => {
    let removed = false;
    const slot = slotRef.current;
    if (!slot) return;
    (async () => {
      try {
        const { createRobot } = await import("./robot-character.js");
        if (removed) return;
        const { preset: p, options: o, onReady: ready } = initial.current;
        const robot = createRobot(slot, { ...PRESETS[p], ...o });
        robotRef.current = robot;
        robot.setExpression(faceRef.current);
        share(robot);
        ready?.(robot);
      } catch (err) {
        console.warn("로봇을 불러오지 못했어요.", err);
        if (!removed) setFailed(true);
      }
    })();
    return () => {
      removed = true;
      robotRef.current?.dispose();
      robotRef.current = null;
      share(null);
    };
  }, []);

  // 표정 바꾸기
  useEffect(() => {
    robotRef.current?.setExpression(expression);
  }, [expression]);

  if (failed) return null;
  return <div ref={slotRef} className={className} style={style} aria-hidden="true" />;
});

export default Robot;
