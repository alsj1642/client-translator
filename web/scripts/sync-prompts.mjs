// 저장소 맨 위 prompts/ 폴더(원본)의 .txt 파일을 web/prompts/로 복사합니다.
// - 프롬프트는 원본 한 곳(../prompts)에서만 고치고, 이 스크립트가 복사본을 맞춰줍니다.
// - dev/build 전에 자동으로 실행돼요 (package.json의 predev, prebuild).
// - 원본 폴더가 안 보이는 곳(예: 배포 서버 설정에 따라)에서는 이미 올라가 있는 복사본을 그대로 씁니다.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(webDir, "..", "prompts");
const target = join(webDir, "prompts");

if (!existsSync(source)) {
  console.log("[sync-prompts] 원본 prompts/ 폴더가 없어 복사본을 그대로 씁니다.");
  process.exit(0);
}

mkdirSync(target, { recursive: true });
const files = readdirSync(source).filter((name) => name.endsWith(".txt"));
for (const name of files) copyFileSync(join(source, name), join(target, name));
console.log(`[sync-prompts] 프롬프트 ${files.length}개를 web/prompts/로 복사했어요.`);
