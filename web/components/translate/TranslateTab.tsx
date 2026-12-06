"use client";
// 번역 탭 (기존 app.py의 render_translate_tab / render_result를 옮김)
// 위에서부터: 흐르는 띠 → '클라이언트 피드백' → 종이 메모 → '랜덤 피드백 뽑기' → 개인정보 안내 + '번역하기'(작은 로봇이 앉음)
// 번역이 끝나면: '번역 결과' → 로봇 + 말풍선 요약 → 종이 4장(해석, 충돌하는 요구, 되물을 질문 후보, 회신 초안)
import { useEffect, useRef, useState } from "react";
import { EMPTY_INPUT_MESSAGE, EXAMPLES, NETWORK_ERROR_MESSAGE, TICKER_LINES } from "@/lib/copy";
import { TRANSLATE_MAX_CHARS } from "@/lib/config";
import { SECTION_TITLES, isNone } from "@/lib/translate";
import Buddy, { type TranslateStatus } from "./Buddy";
import SimpleMarkdown from "./SimpleMarkdown";
import styles from "./translate.module.css";

type Result =
  | { kind: "result"; sections: string[]; summary: string; model: string; promptFile: string }
  | { kind: "notice"; text: string };

// 카드별 아이콘 (기존 CARD_STYLES와 같음, 색은 모두 검정)
const CARD_ICONS = ["psychology", "warning", "help", "mail"];

export default function TranslateTab({ active }: { active: boolean }) {
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<TranslateStatus>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<{ text: string; kind: "warning" | "error" } | null>(null);
  const [copied, setCopied] = useState<"idle" | "done" | "blocked">("idle");
  const [buddyReady, setBuddyReady] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  // '랜덤 피드백 뽑기': 지금 칸에 있는 문장은 빼고 하나 골라 채움
  const pickRandom = () => {
    const options = EXAMPLES.filter((e) => e !== feedback);
    setFeedback(options[Math.floor(Math.random() * options.length)]);
  };

  const translate = async () => {
    setResult(null);
    setError(null);
    setCopied("idle");
    // 1) 입력이 비어 있으면 AI를 부르지 않고 안내만
    if (!feedback.trim()) {
      setError({ text: EMPTY_INPUT_MESSAGE, kind: "warning" });
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ feedback: feedback.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.error) {
        setError({ text: data?.error ?? NETWORK_ERROR_MESSAGE, kind: "error" });
        setStatus("error");
        return;
      }
      setResult(data as Result);
      setStatus("result");
    } catch {
      setError({ text: NETWORK_ERROR_MESSAGE, kind: "error" });
      setStatus("error");
    }
  };

  // 결과가 나오면 '번역 결과' 제목까지 부드럽게 한 번 내려감 (오류면 안 내려감)
  useEffect(() => {
    if (!result || !resultRef.current) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = window.scrollY + resultRef.current.getBoundingClientRect().top - 24;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
  }, [result]);

  // 회신 초안 복사: 기본 방법이 막힌 브라우저(앱 안 브라우저 등)는 옛날 방식으로 한 번 더, 그래도 안 되면 직접 복사 안내
  const copyReply = async (text: string) => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      area.remove();
    }
    setCopied(ok ? "done" : "blocked");
    if (ok) setTimeout(() => setCopied("idle"), 2000);
  };

  const loading = status === "loading";
  // 로봇이 버튼에 앉아 있으면 글자를 오른쪽으로 밀어요 (카드 4장 결과일 때만 로봇이 결과 자리로 옮겨 가요)
  const onButton = buddyReady && !(status === "result" && result?.kind === "result");
  const ticker = TICKER_LINES.map(([line, emoji]) => (
    <span key={line} className={styles.tickerItem}>
      <span>{line}</span>
      <span className={styles.tickerEmoji}>{emoji}</span>
    </span>
  ));

  return (
    <div className={styles.tab}>
      {/* 클라이언트 말투가 옆으로 천천히 흐르는 형광 띠. 끊김 없이 돌도록 같은 내용을 두 번 이어 붙임 */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {ticker}
          {ticker}
        </div>
      </div>

      <label htmlFor="feedback" className={styles.title}>
        클라이언트 피드백
      </label>
      {/* 입력 칸 = 종이 메모 (머리말 + 입력 칸, 오른쪽 아래가 접힘) */}
      <div className={`paper paper-input ${styles.memo}`}>
        <div className={`typed-rule ${styles.memoHead}`} aria-hidden="true">
          <p>FROM. 클라이언트</p>
          <p>TO. 눈치봇</p>
        </div>
        <textarea
          id="feedback"
          className={styles.memoInput}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          maxLength={TRANSLATE_MAX_CHARS}
          placeholder="예) 전체적으로 좀 더 고급스럽게, 근데 너무 무겁진 않게 해주세요. 로고는 더 크게요."
        />
      </div>

      <div>
        <button type="button" className="btn btn-small" onClick={pickRandom}>
          <span className="icon" aria-hidden="true">casino</span>
          랜덤 피드백 뽑기
        </button>
      </div>

      <div className={styles.actions}>
        <p className={`caption ${styles.privacy}`}>
          <span className={`icon ${styles.lock}`} aria-hidden="true">lock</span>
          실명·연락처·회사명은 지우고 넣어주세요.
        </p>
        <button
          ref={buttonRef}
          type="button"
          className={`btn btn-primary ${styles.go}`}
          data-buddy={onButton || undefined}
          onClick={translate}
          disabled={loading}
          aria-busy={loading}
        >
          <span ref={labelRef}>번역하기</span>
        </button>
      </div>

      {/* 번역 중 표시, 안내·오류 문구 (화면 낭독기에도 읽힘) */}
      <div aria-live="polite">
        {loading && (
          <p className={styles.loading}>
            <span className={styles.spinner} aria-hidden="true" />
            눈치 보는 중…
          </p>
        )}
        {error && (
          <div className={`${styles.alert} ${error.kind === "warning" ? styles.warning : ""}`} role="alert">
            <span className="icon" aria-hidden="true">{error.kind === "warning" ? "warning" : "info"}</span>
            <p>{error.text}</p>
          </div>
        )}
      </div>

      {/* 4장으로 나눌 수 없는 답변(너무 짧음, 개인정보 안내 등)은 안내 한 장으로 그대로 */}
      {result?.kind === "notice" && (
        <section ref={resultRef} className={`paper ${styles.card}`} aria-label="AI 안내">
          <h3 className={`typed-rule ${styles.cardTitle}`}>
            <span className="icon" aria-hidden="true">info</span> AI 안내
          </h3>
          <div className={styles.cardBody}>
            <SimpleMarkdown text={result.text} />
          </div>
        </section>
      )}

      {result?.kind === "result" && (
        <section ref={resultRef} className={styles.result} aria-labelledby="result-title">
          <h2 id="result-title" className={styles.resultTitle}>
            번역 결과
          </h2>
          {/* 왼쪽 빈 자리에 버튼 위 작은 로봇이 옮겨와 앉고, 오른쪽 말풍선에 요약 */}
          <div className={styles.talk}>
            <div ref={spotRef} className={styles.robotSpot} aria-hidden="true" />
            <p className={`bubble ${styles.summary}`}>{result.summary}</p>
          </div>
          {SECTION_TITLES.map((title, idx) => {
            const body = result.sections[idx];
            return (
              <article key={title} className={`paper ${styles.card}`}>
                <h3 className={`typed-rule ${styles.cardTitle}`}>
                  <span className="icon" aria-hidden="true">{CARD_ICONS[idx]}</span> {idx + 1}. {title}
                </h3>
                <div className={styles.cardBody}>
                  {idx === 1 && isNone(body) ? (
                    <p className={styles.none}>
                      <span className="icon" aria-hidden="true">check_circle</span> 서로 부딪히는 요구는 없어요.
                    </p>
                  ) : idx === 3 ? (
                    <>
                      {/* 회신 초안은 오른쪽 위 버튼으로 바로 복사 */}
                      <div className={styles.reply}>
                        <pre>{body}</pre>
                        <button
                          type="button"
                          className={styles.copy}
                          onClick={() => copyReply(body)}
                          aria-label={copied === "done" ? "복사했어요" : "회신 초안 복사"}
                          title={copied === "done" ? "복사했어요" : "복사"}
                        >
                          <span className="icon" aria-hidden="true">{copied === "done" ? "check_circle" : "content_copy"}</span>
                        </button>
                      </div>
                      <p className="caption" aria-live="polite">
                        {copied === "done"
                          ? "복사했어요. 메일이나 메신저에 붙여넣으세요."
                          : copied === "blocked"
                            ? "이 브라우저는 자동 복사를 막고 있어요. 글을 드래그해서 복사해주세요."
                            : "오른쪽 위 아이콘을 누르면 복사돼요."}
                      </p>
                    </>
                  ) : (
                    <SimpleMarkdown text={body} />
                  )}
                </div>
              </article>
            );
          })}
          <p className="caption">
            모델: {result.model} · 프롬프트: prompts/{result.promptFile}
          </p>
        </section>
      )}

      <Buddy
        status={status}
        active={active}
        button={buttonRef}
        label={labelRef}
        spot={spotRef}
        onReady={() => setBuddyReady(true)}
      />
    </div>
  );
}
