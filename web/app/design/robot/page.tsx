// 로봇 표정 시험 페이지 (확인용 임시 페이지, 화면을 다 옮기면 지워요)
// 주소: /design/robot — 표정 6가지와 화면별 설정(메인·버튼·하소연)이 잘 나오는지 봐요.
import type { Metadata } from "next";
import RobotLab from "./RobotLab";

export const metadata: Metadata = { title: "눈치봇 · 로봇 표정 시험", robots: { index: false } };

export default function RobotPage() {
  return <RobotLab />;
}
