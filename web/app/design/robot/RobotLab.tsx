"use client";
import { useRef, useState } from "react";
import Robot, { type RobotExpression, type RobotHandle } from "@/components/robot/Robot";
import styles from "./robot.module.css";

const FACES: { name: RobotExpression; when: string }[] = [
  { name: "기본", when: "평소" },
  { name: "생각 중", when: "번역 중, 한마디 기다리는 중" },
  { name: "정중", when: "결과가 나왔을 때, 하소연 '정중'" },
  { name: "팩폭", when: "하소연 '팩폭'" },
  { name: "오류", when: "오류, 빈 입력" },
  { name: "하트", when: "번역 화면 로봇을 눌렀을 때" },
];

export default function RobotLab() {
  const [face, setFace] = useState<RobotExpression>("기본");
  const big = useRef<RobotHandle | null>(null);

  return (
    <main className={styles.page}>
      <p className={styles.brand}>눈치봇👀</p>
      <p className="caption">로봇 표정 시험 · 확인용 임시 페이지</p>

      <section className={styles.section}>
        <h2 className={styles.label}>표정 6가지 (하소연 로봇 설정, 200px)</h2>
        <div className={styles.grid}>
          {FACES.map((f) => (
            <figure key={f.name} className={`paper ${styles.cell}`} data-face={f.name}>
              <Robot preset="vent" expression={f.name} className={styles.robot} />
              <figcaption>
                <span className={styles.faceName}>{f.name}</span>
                <span className="caption">{f.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>메인 로봇 (등장 효과 · 드래그로 돌려보기 · 꾹 눌러 옮기기 · 톡 누르면 점프)</h2>
        <div className={styles.stage}>
          <Robot preset="hero" expression={face} ref={big} className={styles.heroRobot} />
        </div>
        <div className={styles.controls}>
          {FACES.map((f) => (
            <button
              key={f.name}
              type="button"
              className={`btn btn-small ${face === f.name ? styles.on : ""}`}
              onClick={() => setFace(f.name)}
            >
              {f.name}
            </button>
          ))}
          <button type="button" className="btn btn-primary" onClick={() => big.current?.jump()}>
            점프
          </button>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>번역하기 버튼 로봇 설정 (고개 고정, 눈만 따라봄, 누르면 하트)</h2>
        <Robot preset="buddy" className={styles.robot} />
      </section>
    </main>
  );
}
