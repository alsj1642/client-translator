import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "눈치봇 · 클라이언트 피드백 번역",
  description: "클라이언트의 모호한 피드백, 눈치껏 번역해드려요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
