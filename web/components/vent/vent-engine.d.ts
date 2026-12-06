// vent-engine.js(하소연 탭 움직임)가 받는 값 설명서
export function createVent(
  root: HTMLElement,
  data: {
    fixedReply: string;
    errorReply: string;
    crisisWords: string[];
    crisisReply: string;
    distressWords: string[];
    distressReply: string;
    robotOptions?: object;
  },
): { dispose(): void };
