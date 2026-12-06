// 첫 화면: 소개 영역 + 스크롤하면 커지는 박스 (안의 탭 화면은 5·6단계에서 채워요)
import Landing from "@/components/landing/Landing";

export default function Home() {
  return (
    <Landing>
      <div className="pill-tabs" role="tablist" aria-label="화면 고르기">
        <button role="tab" aria-selected="true">
          <span className="icon" aria-hidden="true">translate</span>번역
        </button>
        <button role="tab" aria-selected="false">
          <span className="icon" aria-hidden="true">sentiment_dissatisfied</span>하소연
        </button>
      </div>
      <p style={{ marginTop: 40, fontSize: "var(--fs-title)" }}>번역 화면은 다음 단계에서 옮겨요.</p>
      <p className="caption">지금은 소개 영역과 스크롤 효과만 옮긴 상태예요.</p>
    </Landing>
  );
}
