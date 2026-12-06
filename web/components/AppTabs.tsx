"use client";
// 번역 / 하소연 탭. 고른 탭은 형광 연두 알약. 두 탭은 모두 그려두고 안 보이는 쪽만 숨겨요
// (탭을 오가도 적던 글이나 결과가 사라지지 않게).
import { useState } from "react";
import TranslateTab from "./translate/TranslateTab";
import styles from "./app-tabs.module.css";

const TABS = [
  { id: "translate", label: "번역", icon: "translate" },
  { id: "vent", label: "하소연", icon: "sentiment_dissatisfied" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function AppTabs({ vent }: { vent?: React.ReactNode }) {
  const [tab, setTab] = useState<TabId>("translate");

  // 키보드 ←/→로 탭 옮기기
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    setTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <>
      <div className="pill-tabs" role="tablist" aria-label="화면 고르기" onKeyDown={onKeyDown}>
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
          >
            <span className="icon" aria-hidden="true">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>
      <div id="panel-translate" role="tabpanel" aria-labelledby="tab-translate" hidden={tab !== "translate"} className={styles.panel}>
        <TranslateTab active={tab === "translate"} />
      </div>
      <div id="panel-vent" role="tabpanel" aria-labelledby="tab-vent" hidden={tab !== "vent"} className={styles.panel}>
        {vent ?? <p className="caption">하소연 탭은 다음 단계에서 옮겨요.</p>}
      </div>
    </>
  );
}
