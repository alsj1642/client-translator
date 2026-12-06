"use client";
// 첫 화면(소개 영역) + 스크롤하면 커지는 미색 박스. 기존 hero/hero.js와 styles.css의 스크롤 효과를 옮겼어요.
// - 소개 영역은 스크롤해도 제자리(sticky). 아래로 내릴수록 불투명 유리가 덮이고 살짝 작아짐 (--frost)
// - 첫 화면 아래에 미색 박스가 120px 걸쳐 보이고, 내릴수록 양옆으로 넓어져 화면을 채움 (--sheet)
// - 박스가 거의 다 차면 안의 내용(탭 화면)이 떠오르며 나타나고, 그 전에는 클릭·키보드 이동을 막음
// - 큰 카피: 흐릿하게 떨리다가 → 로봇이 3D로 바뀌며 '모호한' → '피드백🤔' → 아랫줄을 차례로 바라보면 또렷해짐
//   → 정면을 보며 ^ ^ + 아랫줄에 형광펜. "애니메이션 줄이기"면 처음부터 또렷한 글자 + 형광펜
import { useEffect, useRef } from "react";
import Robot, { type RobotHandle } from "@/components/robot/Robot";
import styles from "./landing.module.css";

const PEEK = 120; // 첫 화면 아래에 박스가 걸쳐 보이는 높이(px). landing.module.css의 --peek와 같게
const SHEET_READY = 0.96; // --sheet가 이 이상이면 안의 내용이 90% 넘게 보임 → 그때부터 누를 수 있음

// 큰 카피 등장 시간 (기존 hero.js의 GAZE와 같음. 느리다는 의견이 있어 줄인 값이라 더 길게 하지 않아요)
const GAZE = {
  start: 100, // 3D로 바뀐 뒤 처음 바라보기까지(ms)
  step: 420, // 한 곳을 바라보는 시간(ms)
  clearAfter: 150, // 바라본 뒤 글자가 또렷해지기 시작하기까지(ms)
  smile: 1200, // 정면을 보며 웃는 시간(ms)
  fallback: 9000, // 로봇이 이 시간 안에 안 나타나면 그냥 글자를 또렷하게(ms)
};

const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Landing({ children }: { children: React.ReactNode }) {
  const heroRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leftRef = useRef<HTMLSpanElement>(null);
  const rightRef = useRef<HTMLSpanElement>(null);
  const singleRef = useRef<HTMLSpanElement>(null);
  const robotRef = useRef<RobotHandle | null>(null);
  const playRef = useRef<() => void>(() => {});

  // 1) 큰 카피 등장 준비
  useEffect(() => {
    const title = titleRef.current;
    const words = [leftRef.current, rightRef.current, singleRef.current].filter(Boolean) as HTMLElement[];
    if (!title) return;
    if (reduceMotion()) {
      title.classList.add(styles.marked); // 효과 없이 마지막 모습 그대로
      return;
    }
    title.classList.add(styles.fuzzy);
    const timers: number[] = [];
    const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const clearAll = () => {
      words.forEach((w) => w.classList.add(styles.clear));
      title.classList.add(styles.marked);
    };
    later(GAZE.fallback, clearAll);

    let played = false;
    // 로봇이 3D로 바뀌는 순간(onReveal) 불림
    playRef.current = () => {
      const robot = robotRef.current;
      if (played || !robot) return;
      played = true;
      words.forEach((word, i) => {
        const at = GAZE.start + i * GAZE.step;
        later(at, () => {
          // 글자 덩어리 가운데를 바라봄 (.left/.right는 칸 전체가 아니라 실제 글자 쪽)
          const r = word.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(word);
          const t = range.getBoundingClientRect();
          robot.lookAt({ x: t.left + t.width / 2 || r.left + r.width / 2, y: t.top + t.height / 2 || r.top + r.height / 2 });
        });
        later(at + GAZE.clearAfter, () => word.classList.add(styles.clear));
      });
      const front = GAZE.start + words.length * GAZE.step;
      later(front, () => {
        robot.lookAt("viewer");
        title.classList.add(styles.marked);
        robot.setExpression("정중");
      });
      later(front + GAZE.smile, () => {
        robot.setExpression("기본");
        robot.lookAt(null);
      });
    };
    return () => timers.forEach(clearTimeout);
  }, []);

  // 2) 스크롤에 맞춰 --frost(소개 영역 유리), --sheet(박스 커진 정도) 바꾸기
  useEffect(() => {
    const hero = heroRef.current;
    const sheet = sheetRef.current;
    const content = contentRef.current;
    if (!hero || !sheet || !content) return;
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const frost = clamp01(y / (hero.offsetHeight * 0.7));
      const grow = clamp01(y / Math.max(1, hero.offsetHeight - PEEK));
      hero.style.setProperty("--frost", frost.toFixed(3));
      sheet.style.setProperty("--sheet", grow.toFixed(3));
      const ready = grow >= SHEET_READY;
      sheet.toggleAttribute("data-ready", ready);
      content.inert = !ready; // 흐릴 때는 키보드 Tab 이동도 막음
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // 3) '번역하러 가기 ↓': 박스가 화면을 다 채우는 곳까지 부드럽게 내려감
  const goToTranslate = () => {
    const hero = heroRef.current;
    if (!hero) return;
    window.scrollTo({ top: hero.offsetHeight - PEEK, behavior: reduceMotion() ? "instant" : "smooth" });
    // 다 내려가면 키보드 초점을 탭 화면 첫 칸(고른 탭)으로 옮겨줌 (키보드·화면 낭독기 사용자가 길을 잃지 않게)
    let moved = false;
    const focusContent = () => {
      if (moved) return;
      moved = true;
      window.removeEventListener("scrollend", focusContent);
      requestAnimationFrame(() => {
        const first = contentRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"], button, textarea');
        first?.focus({ preventScroll: true });
      });
    };
    window.addEventListener("scrollend", focusContent);
    window.setTimeout(focusContent, reduceMotion() ? 50 : 1200); // scrollend를 모르는 브라우저용
  };

  return (
    <>
      <section ref={heroRef} className={styles.hero} aria-label="서비스 소개">
        <div className={styles.heroBox}>
          <header className={styles.top}>
            <p className={styles.brand}>눈치봇👀</p>
          </header>

          {/* 큰 카피: 로봇 뒤에 깔리고 화면 폭을 꽉 채움. 화면 낭독기에는 한 문장으로 읽혀요 */}
          <h1 ref={titleRef} className={styles.title} aria-label="모호한 피드백, 눈치껏 번역해드릴게요">
            <span className={styles.line} aria-hidden="true">
              <span ref={leftRef} className={styles.left}>모호한</span>
              <span ref={rightRef} className={styles.right}>피드백🤔</span>
            </span>
            <span ref={singleRef} className={`${styles.line} ${styles.single}`} aria-hidden="true">
              <span className={styles.part}>눈치껏👀</span> <span className={styles.part}>번역해드릴게요👌</span>
            </span>
          </h1>

          {/* 3D 로봇: 가운데, 큰 카피 위. 못 불러오면 빈 자리로 남고 9초 뒤 글자만 또렷해져요 */}
          <Robot
            preset="hero"
            ref={robotRef}
            className={styles.robot}
            options={{ onReveal: () => playRef.current() }}
          />

          <footer className={styles.bottom}>
            <button type="button" className={styles.hint} onClick={goToTranslate}>
              번역하러 가기 ↓
            </button>
          </footer>

          {/* 아래로 스크롤할수록 짙어지는 불투명 유리 */}
          <div className={styles.frost} aria-hidden="true" />
        </div>
      </section>

      {/* 스크롤하면 커지는 미색 박스. 안의 내용(탭 화면)은 박스가 거의 다 차면 나타남 */}
      <div ref={sheetRef} className={styles.sheet} id="translate">
        <div ref={contentRef} className={styles.content}>
          {children}
        </div>
      </div>
    </>
  );
}
