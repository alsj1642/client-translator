import type { Metadata, Viewport } from "next";
import "./globals.css";

// 링크를 메신저·SNS에 붙였을 때 보이는 제목·설명·이미지 (이미지는 app/opengraph-image.png)
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "눈치봇 · 클라이언트 피드백 번역",
  description: "클라이언트의 모호한 피드백, 눈치껏 번역해드려요. 해석·충돌하는 요구·되물을 질문·회신 초안까지.",
  openGraph: {
    title: "눈치봇 · 클라이언트 피드백 번역",
    description: "클라이언트의 모호한 피드백, 눈치껏 번역해드려요.",
    type: "website",
    locale: "ko_KR",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

// 화면에서 쓰는 Material 아이콘 이름 (Google Fonts 규칙상 알파벳 순서로 적어야 해요)
// 아이콘을 새로 쓰면 여기에 이름을 더해주세요. 쓰는 아이콘만 받아서 글꼴 파일이 아주 작아요.
const ICONS = [
  "casino", "check_circle", "content_copy", "help", "info", "lock",
  "mail", "psychology", "sentiment_dissatisfied", "translate", "warning",
].sort();
const ICON_FONT = `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0,0&icon_names=${ICONS.join(",")}&display=block`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={ICON_FONT} />
        <link rel="preload" href="/fonts/Mona12TextKR.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
