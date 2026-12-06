// 메인 로봇 등장 효과만 따로 보는 확인용 임시 페이지 (/design/robot/hero)
"use client";
import Robot from "@/components/robot/Robot";

export default function HeroRobotOnly() {
  return (
    <main style={{ height: "100svh", display: "grid", placeItems: "center" }}>
      <Robot preset="hero" style={{ width: "min(560px, 62vw, 64vh)", height: "min(560px, 62vw, 64vh)" }} />
    </main>
  );
}
