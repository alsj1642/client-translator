# 눈치봇 · Next.js 버전

Streamlit 버전(저장소 맨 위 `app.py`)을 Next.js + Vercel로 옮기는 폴더예요.
Streamlit 무료 배포는 오래 방문이 없으면 앱이 잠들어서, 잠들지 않는 Vercel로 옮기고 있어요.

## 들어 있는 것
- 첫 화면: 소개 영역(3D 로봇 등장, 큰 카피, 형광펜) + 스크롤하면 커지는 박스 — `components/landing/`
- 번역 탭: 피드백 → 카드 4장(해석·충돌·질문·회신), 버튼 위 작은 로봇 — `components/translate/`
- 하소연 탭: 적고 구겨서 던지기 → 로봇 한마디, 쓰레기통 불태우기 — `components/vent/`
- 서버 쪽 창구: `app/api/translate`(번역), `app/api/vent`(하소연 한마디, 켜짐일 때만)

## 파일 안내
| 파일 | 하는 일 |
|---|---|
| `lib/config.ts` | 모델 이름, 프롬프트 파일 이름 — **바꿀 땐 여기만** |
| `lib/ai.ts` | API 키 읽기, 프롬프트 읽기, OpenAI 호출, 쉬운 오류 안내 (서버 전용) |
| `lib/translate.ts` | 카드 4장 나누기, 로봇 말풍선 요약 (기존 app.py와 같은 규칙) |
| `lib/vent-rules.ts` | 하소연 고정 문구, 안전 단어 목록 (화면·서버 같이 씀) |
| `lib/vent.ts` | 로봇 한마디 만들기 (서버 전용) |
| `app/globals.css` | 디자인 값 한곳 모음 — 색·선·모서리를 바꿀 땐 여기만 |
| `lib/copy.ts` | 화면 문구 (흐르는 띠, 랜덤 예시 피드백) |
| `app/opengraph-image.png` | 링크를 메신저에 붙였을 때 보이는 미리보기 이미지 |
| `components/robot/Robot.tsx` | 3D 로봇 부품. 화면별 설정(메인·버튼·하소연)은 `PRESETS` |
| `components/robot/robot-character.js` | 3D 로봇 코드 **복사본**. 원본은 저장소 맨 위 `hero/robot-character.js` (그 원본은 robot-character 프로젝트). 여기서 직접 고치지 마세요 |
| `prompts/` | 프롬프트 **복사본**. 원본은 저장소 맨 위 `prompts/`. 여기서 직접 고치지 마세요 |
| `scripts/sync-sources.mjs` | 위 두 복사본을 원본에서 자동으로 맞춰요 (실행·배포할 때마다) |
| `public/fonts/` | Mona12 글꼴 (SIL OFL) |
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
