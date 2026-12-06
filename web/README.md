# 눈치봇 · Next.js 버전 (옮기는 중)

Streamlit 버전(저장소 맨 위 `app.py`)을 Next.js + Vercel로 옮기는 폴더예요.
Streamlit 무료 배포는 오래 방문이 없으면 앱이 잠들어서, 잠들지 않는 Vercel로 옮기고 있어요.

## 지금까지 된 것 (1단계: 서버 쪽 창구)
- `app/api/translate` — 번역 창구. 피드백을 받아 AI(gpt-4.1-mini)에게 묻고 카드 4장으로 나눠 돌려줘요.
- `app/api/vent` — 하소연 창구. '눈치봇의 한마디'가 켜져 있을 때만 글(앞 300자)을 받아 로봇 한마디를 돌려줘요. 글은 저장하지 않아요.
- 화면은 아직 없어요 (2단계부터).

## 파일 안내
| 파일 | 하는 일 |
|---|---|
| `lib/config.ts` | 모델 이름, 프롬프트 파일 이름 — **바꿀 땐 여기만** |
| `lib/ai.ts` | API 키 읽기, 프롬프트 읽기, OpenAI 호출, 쉬운 오류 안내 (서버 전용) |
| `lib/translate.ts` | 카드 4장 나누기, 로봇 말풍선 요약 (기존 app.py와 같은 규칙) |
| `lib/vent-rules.ts` | 하소연 고정 문구, 안전 단어 목록 (화면·서버 같이 씀) |
| `lib/vent.ts` | 로봇 한마디 만들기 (서버 전용) |
| `prompts/` | 프롬프트 **복사본**. 원본은 저장소 맨 위 `prompts/`이고, 실행할 때 자동으로 복사돼요. 여기서 직접 고치지 마세요 |
| `tests/` | 기존 파이썬과 결과가 같은지 확인하는 테스트 (`npm test`) |

## API 키
- 코드에는 키를 넣지 않아요.
- 배포 사이트: Vercel 프로젝트 설정 → Environment Variables에 `OPENAI_API_KEY`
- 내 컴퓨터: `.env.example`을 복사해 `.env.local`로 이름을 바꾸고 키를 붙여넣기 (`.env.local`은 GitHub에 안 올라가요)

## 내 컴퓨터에서 실행 (필요할 때만)
```
cd web
npm install
npm run dev
```
브라우저에서 http://localhost:3000 을 열면 돼요.
