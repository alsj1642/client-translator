// 저장소 맨 위에 있는 원본 파일을 web/ 안으로 복사합니다. (원본 한 곳에서만 고치고, 복사본은 자동으로 맞춰요)
// - prompts/*.txt          → web/prompts/                    (AI 지시문)
// - hero/robot-character.js → web/components/robot/           (3D 로봇. 원본은 robot-character 프로젝트, 여기서 고치지 않음)
// dev/build 전에 자동으로 실행돼요 (package.json의 predev, prebuild).
// 원본이 안 보이는 곳(예: 배포 서버 설정에 따라)에서는 이미 올라가 있는 복사본을 그대로 씁니다.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoDir = join(webDir, "..");

// 1) 프롬프트
const promptSrc = join(repoDir, "prompts");
if (existsSync(promptSrc)) {
  const target = join(webDir, "prompts");
  mkdirSync(target, { recursive: true });
  const files = readdirSync(promptSrc).filter((name) => name.endsWith(".txt"));
  for (const name of files) copyFileSync(join(promptSrc, name), join(target, name));
  console.log(`[sync] 프롬프트 ${files.length}개를 web/prompts/로 복사했어요.`);
} else {
  console.log("[sync] 원본 prompts/ 폴더가 없어 복사본을 그대로 씁니다.");
}

// 2) 3D 로봇
const robotSrc = join(repoDir, "hero", "robot-character.js");
if (existsSync(robotSrc)) {
  const target = join(webDir, "components", "robot");
  mkdirSync(target, { recursive: true });
  copyFileSync(robotSrc, join(target, "robot-character.js"));
  console.log("[sync] 3D 로봇(robot-character.js)을 web/components/robot/으로 복사했어요.");
} else {
  console.log("[sync] 원본 hero/robot-character.js가 없어 복사본을 그대로 씁니다.");
}
