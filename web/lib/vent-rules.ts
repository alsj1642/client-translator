// 하소연 탭 규칙과 안전장치 (기존 app.py와 같은 값)
// 화면(브라우저)에서 먼저 검사하고, 서버에서 한 번 더 검사해요. 단어 목록은 이 파일 한 곳에만 둡니다.

export const VENT_FIXED_REPLY = "다 털었어요. 한결 가볍죠?"; // 로봇 한마디를 끈 경우 보여줄 고정 문구
export const VENT_MAX_CHARS = 300; // AI에게 보내는 하소연 글의 최대 글자 수 (앞부분만)
export const VENT_MAX_TOKENS = 120; // AI 답의 최대 길이 (한두 문장, '걱정' 말투일 때는 두세 문장)
export const VENT_TONES = ["정중", "팩폭"] as const; // 사용자가 고르는 로봇 말투 (로봇 표정 이름과 같음)
export type VentTone = (typeof VENT_TONES)[number];
export const VENT_ERROR_REPLY = "앗, 지금은 한마디가 어려워요. 그래도 다 털었어요.";

// 1) 자해·죽음 신호가 있는 글: AI에 보내지 않고, 켜짐/꺼짐과 상관없이 바로 도움받을 곳을 알려줍니다.
//    ('짜증나 죽겠네', '목숨 걸고', '극단적인 요청'처럼 흔히 쓰는 표현은 걸리지 않게 뺐습니다)
export const VENT_CRISIS_WORDS = [
  "죽고 싶", "죽고싶", "자살", "자해", "사라지고 싶", "사라지고싶",
  "살기 싫", "살고 싶지 않", "그만 살", "뛰어내리",
];
export const VENT_CRISIS_REPLY =
  "많이 힘들었겠어요. 그런 마음이 들 땐 혼자 견디지 말고 자살예방상담전화 109에 이야기해보세요. 언제든 들어줘요.";

// 2) 힘듦이 심해 보이는 글: 고른 말투와 상관없이 '걱정' 말투로 (한마디를 끄면 아래 고정 문구)
export const VENT_DISTRESS_WORDS = [
  "번아웃", "잠도 못", "잠을 못", "못 자", "그만두고 싶", "그만두고싶", "우울",
  "숨이 막", "버티기 힘", "너무 지쳐", "울었", "눈물",
];
export const VENT_DISTRESS_REPLY =
  "오늘 정말 많이 지쳤겠어요. 일은 잠깐 내려놓고 푹 쉬고, 힘들면 믿을 만한 사람에게 꼭 이야기해요.";

/** 글에 words 중 하나라도 들어 있으면 true */
export const hasAny = (text: string, words: string[]) => words.some((w) => text.includes(w));

/** 글자 단위로 앞에서 n자만 (이모지가 반으로 잘리지 않게) */
export const firstChars = (text: string, n: number) => Array.from(text).slice(0, n).join("");

export type RobotFace = "기본" | "생각 중" | "정중" | "팩폭" | "오류" | "하트";
export type VentReply = { text: string; face: RobotFace };
