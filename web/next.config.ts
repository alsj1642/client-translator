import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 배포 서버에 프롬프트 파일(web/prompts/*.txt)도 같이 실어 보내기
  outputFileTracingIncludes: {
    "/api/translate": ["./prompts/**/*"],
    "/api/vent": ["./prompts/**/*"],
  },
};

export default nextConfig;
