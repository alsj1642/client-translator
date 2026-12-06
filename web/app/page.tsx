// 첫 화면: 소개 영역 + 스크롤하면 커지는 박스 + 번역/하소연 탭
import AppTabs from "@/components/AppTabs";
import Landing from "@/components/landing/Landing";

export default function Home() {
  return (
    <Landing>
      <AppTabs />
    </Landing>
  );
}
