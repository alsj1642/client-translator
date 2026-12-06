// robot-character.js(3D 로봇)가 받는 옵션과 돌려주는 기능을 적어둔 설명서예요. (코드는 robot-character.js)
export type RobotExpression = "기본" | "정중" | "팩폭" | "생각 중" | "오류" | "하트";

export interface RobotOptions {
  background?: string | null; // 배경색 (기본 = 투명)
  rotate?: boolean; // 드래그로 돌려보기
  zoom?: boolean; // 휠 확대 (켜면 페이지 스크롤이 막혀요)
  halo?: boolean; // 로봇 뒤 빛 번짐 (눈치봇은 항상 false)
  intro?: boolean; // 처음 나타날 때 설계도 윤곽선 → 3D
  lineColor?: string;
  lineGlow?: number;
  introPixel?: number; // 등장 효과 도트 칸 크기(px)
  sparkle?: boolean; // 3D로 바뀔 때 픽셀 별 반짝이
  draggable?: boolean; // 꾹 눌러 끌면 자리 옮기기
  pressFace?: RobotExpression; // 눌러서 점프하는 동안 표정
  turnHead?: boolean; // 마우스 쪽으로 고개 돌리기 (끄면 눈만 따라봄)
  onReveal?: (() => void) | null; // 등장 효과에서 눈이 보이기 시작할 때
}

export interface RobotHandle {
  setExpression(name: RobotExpression): void;
  jump(): void;
  dispose(): void;
  expressions: RobotExpression[];
  getOffset(): { x: number; y: number };
  setOffset(x: number, y: number): void;
  isHeld(): boolean;
  hits(event: { clientX: number; clientY: number }): boolean;
  lookAt(target: { x: number; y: number } | "viewer" | null): void;
}

export const EXPRESSION_NAMES: RobotExpression[];
export function createRobot(container: HTMLElement, options?: RobotOptions): RobotHandle;
