// ==============================================
// 설정: 바꾸고 싶으면 여기만 고치면 됩니다. (기존 app.py 맨 위와 같은 역할)
// ==============================================
export const MODEL_NAME = "gpt-4.1-mini"; // 사용할 OpenAI 모델 이름
export const PROMPT_FILE = "v2_1.txt"; // 번역 탭 프롬프트 (web/prompts/ 안의 파일 이름)
export const VENT_PROMPT_FILE = "vent_v6.txt"; // 하소연 탭 로봇 한마디용 프롬프트

// 번역 탭에 받는 피드백 최대 글자 수 (공개 주소라 너무 긴 글로 크레딧이 새지 않게)
export const TRANSLATE_MAX_CHARS = 2000;
