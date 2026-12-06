// 디자인 견본 페이지 (확인용 임시 페이지, 화면을 다 옮기면 지워요)
// 주소: /design — 기존 Streamlit 화면과 색·선·글꼴·버튼·종이가 같은지 나란히 보려고 만들었어요.
import type { Metadata } from "next";
import styles from "./design.module.css";

export const metadata: Metadata = { title: "눈치봇 · 디자인 견본", robots: { index: false } };

const COLORS = [
  ["잉크", "--ink", "#111111"],
  ["흰 종이", "--white", "#FFFFFF"],
  ["미색 종이", "--paper", "#F4F4EF"],
  ["옅은 회색", "--fill", "#EBEBE6"],
  ["형광 연두", "--neon", "#76F25C"],
  ["보조 글자", "--sub", "#55554F"],
];

export default function DesignSpecimen() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.brand}>눈치봇👀</p>
        <p className="caption">디자인 견본 · 확인용 임시 페이지</p>
      </header>

      <div className={styles.box}>
        {/* 탭 */}
        <section className={styles.section}>
          <h2 className={styles.label}>탭</h2>
          <div className="pill-tabs" role="tablist">
            <button role="tab" aria-selected="true">
              <span className="icon" aria-hidden="true">translate</span>번역
            </button>
            <button role="tab" aria-selected="false">
              <span className="icon" aria-hidden="true">sentiment_dissatisfied</span>하소연
            </button>
          </div>
        </section>

        {/* 흐르는 띠 (움직임은 3단계 이후에) */}
        <section className={styles.section}>
          <h2 className={styles.label}>흐르는 띠</h2>
          <div className={styles.ticker} aria-hidden="true">
            <span>느낌 아시죠?</span><span className={styles.tickerEmoji}>🤔</span>
            <span>좀 더 세련되게</span><span className={styles.tickerEmoji}>✨</span>
            <span>임팩트 있게요</span><span className={styles.tickerEmoji}>💥</span>
            <span>뭔가 아쉬워요</span><span className={styles.tickerEmoji}>😕</span>
          </div>
        </section>

        {/* 입력 메모 */}
        <section className={styles.section}>
          <h2 className={styles.title}>클라이언트 피드백</h2>
          <div className={`paper paper-input ${styles.memo}`}>
            <div className={`typed-rule ${styles.memoHead}`}>
              <p>FROM. 클라이언트</p>
              <p>TO. 눈치봇</p>
            </div>
            <textarea
              className={styles.memoInput}
              rows={5}
              aria-label="클라이언트 피드백"
              placeholder="예) 전체적으로 좀 더 고급스럽게, 근데 너무 무겁진 않게 해주세요. 로고는 더 크게요."
            />
          </div>
          <div className={styles.row}>
            <button className="btn btn-small" type="button">
              <span className="icon" aria-hidden="true">casino</span>랜덤 피드백 뽑기
            </button>
          </div>
          <div className={styles.actions}>
            <p className="caption">
              <span className="icon" aria-hidden="true" style={{ fontSize: 15, verticalAlign: "-3px" }}>lock</span>{" "}
              실명·연락처·회사명은 지우고 넣어주세요.
            </p>
            <button className={`btn btn-primary ${styles.wide}`} type="button">번역하기</button>
          </div>
        </section>

        {/* 결과 말풍선 + 결과 종이 */}
        <section className={styles.section}>
          <h2 className={styles.cardHeading}>번역 결과</h2>
          <div className={styles.talk}>
            <div className={styles.robotSpot} aria-hidden="true">로봇 자리</div>
            <p className="bubble">번역을 마쳤어요. 해석은 세 가지, 부딪히는 요구는 없어요.</p>
          </div>
          <article className={`paper ${styles.card}`}>
            <h3 className={`typed-rule ${styles.cardTitle}`}>
              <span className="icon" aria-hidden="true">psychology</span> 1. 해석
            </h3>
            <ul>
              <li>전체 디자인을 좀 더 고급스럽게 보이게 하고 싶다.</li>
              <li>그러나 고급스러움이 너무 무거운 느낌이 되지 않길 원한다.</li>
            </ul>
          </article>
          <article className={`paper ${styles.card}`}>
            <h3 className={`typed-rule ${styles.cardTitle}`}>
              <span className="icon" aria-hidden="true">mail</span> 4. 회신 초안
            </h3>
            <pre className={styles.code}>고급스러운 느낌을 원하시는 것과 무겁지 않은 분위기를 원하는 점 잘 이해했습니다.</pre>
          </article>
        </section>

        {/* 하소연: 캡슐 필터 + 버튼 */}
        <section className={styles.section}>
          <h2 className={styles.title}>하소연 적기</h2>
          <div className={styles.filters}>
            <div className={styles.filter}>
              <span className={styles.filterLabel}>눈치봇의 한마디</span>
              <div className="capsules" role="radiogroup" aria-label="눈치봇의 한마디">
                <button role="radio" aria-checked="true">켜짐</button>
                <button role="radio" aria-checked="false">꺼짐</button>
              </div>
            </div>
            <div className={styles.filter}>
              <span className={styles.filterLabel}>말투</span>
              <div className="capsules" role="radiogroup" aria-label="말투">
                <button role="radio" aria-checked="true">정중</button>
                <button role="radio" aria-checked="false">팩폭</button>
              </div>
            </div>
          </div>
          <p className="caption">켜면 로봇이 한마디 해줘요. 적은 글이 AI에게 전달돼요.</p>
          <div className={styles.row}>
            <button className="btn btn-primary" type="button">구겨서 던지기</button>
            <button className="btn btn-secondary" type="button">쓰레기통 불태우기</button>
            <button className="btn btn-primary" type="button" disabled>비활성 버튼</button>
          </div>
        </section>

        {/* 색 */}
        <section className={styles.section}>
          <h2 className={styles.label}>색</h2>
          <div className={styles.swatches}>
            {COLORS.map(([name, token, hex]) => (
              <div key={token} className={styles.swatch}>
                <span className={styles.chip} style={{ background: `var(${token})` }} />
                <span>{name}</span>
                <span className="caption">{hex}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
