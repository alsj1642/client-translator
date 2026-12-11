# 💬 눈치봇

클라이언트의 모호한 피드백, 눈치껏 번역해드려요. 디자이너가 받은 피드백을 붙여넣으면, 눈치봇이 아래 4가지를 카드로 정리해줍니다.

1. **해석** – 가능한 뜻 2~3가지
2. **충돌하는 요구** – 서로 부딪히는 요구 (없으면 "없음")
3. **되물을 질문 후보** – 클라이언트에게 그대로 보낼 수 있는 질문 3개
4. **회신 초안** – 정중한 답장 3~5문장

화면은 탭 두 개예요.

- **번역**: 위 4가지를 타자 친 종이처럼 차례대로 보여줘요. 번역이 끝나면 작은 로봇 눈치봇이 결과를 한 줄로 요약해줘요.
- **하소연**: 클라이언트 때문에 힘들었던 일을 적고 구겨서 쓰레기통에 던져요. 원하면 눈치봇이 한마디 해줘요. 적은 글은 저장되지 않아요.

**서비스 주소: https://client-translator-silk.vercel.app/**

## 버전 이야기

| | 이전 버전 | 지금 버전 |
|---|---|---|
| 만든 도구 | Streamlit (파이썬) — `app.py` | Next.js — `web/` 폴더 |
| 배포 | Streamlit Community Cloud | Vercel |
| 옮긴 이유 | 무료 배포는 12시간 방문이 없으면 앱이 잠들어서, 링크를 누른 사람이 'Zzzz' 화면을 먼저 볼 수 있었어요 | 잠들지 않고 바로 열려요 |

프롬프트(`prompts/`), AI 모델(gpt-4.1-mini), 카드 4장으로 나누는 규칙, 하소연 안전장치는 두 버전이 같아요.
Next.js 버전의 카드 나누기 규칙은 실제 AI 답변 135개로 파이썬과 결과가 같은지 확인했어요 (`web/tests/`).

---

## 실행 방법 (처음 하는 분용)

> 서비스는 Vercel에 올라가 있어서, 고치고 GitHub main에 올리면 자동으로 다시 배포돼요. 내 컴퓨터에서 돌려볼 때만 아래를 따라 하세요.
> 명령어는 **PowerShell**(Windows) 또는 **터미널**(Mac)에 한 줄씩 붙여넣고 Enter를 누르면 됩니다.

### 1단계. Node.js 확인

```
node --version
```

- `v20` 이상이 나오면 OK. 오류가 나면 https://nodejs.org 에서 LTS 버전을 설치하고 창을 다시 여세요.

### 2단계. web 폴더로 이동 + 라이브러리 설치 (처음 한 번만)

```
cd 프로젝트폴더경로/web
npm install
```

### 3단계. API 키 넣기 (처음 한 번만)

1. OpenAI 사이트(https://platform.openai.com/api-keys)에서 API 키를 발급받습니다.
2. `web` 폴더의 `.env.example`을 복사해서 이름을 `.env.local`로 바꿉니다.
3. `.env.local`을 메모장으로 열고 `=` 뒤에 키를 붙여넣고 저장합니다.
   ```
   OPENAI_API_KEY=sk-여기에-본인-키
   ```
   - ⚠️ 이 키는 비밀번호와 같아요. 다른 사람에게 보내거나 채팅에 붙여넣지 마세요.
   - `.env.local`은 GitHub에 올라가지 않아요.

### 4단계. 실행

```
npm run dev
```

브라우저에서 `http://localhost:3000` 을 여세요. 끌 때는 `Ctrl + C`.
실행할 때마다 맨 위 `prompts/` 폴더의 프롬프트와 `hero/robot-character.js`(3D 로봇)가 `web/` 안으로 자동 복사돼요.

### 이전 버전(Streamlit) 실행하기

> 지금 서비스는 Next.js 버전이에요. 아래는 처음 만든 Streamlit 버전(`app.py`)을 내 컴퓨터에서 돌려볼 때만 필요해요. 프롬프트 측정 스크립트(`tests/`)도 이 파이썬 환경을 써요.

> 아래 명령어는 모두 **PowerShell**(Windows) 또는 **터미널**(Mac)에 한 줄씩 복사해서 붙여넣고 Enter를 누르면 됩니다.

#### 0단계. 파이썬 확인

```
python --version
```

- `Python 3.10` 이상이 나오면 OK.
- 오류가 나면 https://www.python.org/downloads/ 에서 설치하세요.
  **Windows는 설치 첫 화면에서 "Add python.exe to PATH" 체크박스를 꼭 켜고** 설치한 뒤, PowerShell을 껐다 다시 여세요.

#### 1단계. 프로젝트 폴더로 이동

```
cd 프로젝트폴더경로
```
예: `cd C:\Users\내이름\Desktop\client-translator`

#### 2단계. 가상환경 만들기 (처음 한 번만)

이 프로젝트 전용 파이썬 공간을 만듭니다.

```
python -m venv .venv
```

#### 3단계. 필요한 라이브러리 설치 (처음 한 번만)

- Windows:
  ```
  .\.venv\Scripts\python -m pip install -r requirements.txt
  ```
- Mac:
  ```
  .venv/bin/python -m pip install -r requirements.txt
  ```

#### 4단계. API 키 넣기 (처음 한 번만)

1. OpenAI 사이트(https://platform.openai.com/api-keys)에서 API 키를 발급받습니다.
2. 폴더에 `.env` 파일이 없다면 `.env.example`을 복사해서 이름을 `.env`로 바꿉니다.
3. `.env` 파일을 메모장으로 열고 `=` 뒤에 키를 붙여넣고 저장합니다.
   ```
   OPENAI_API_KEY=sk-여기에-본인-키
   ```
   - 따옴표나 띄어쓰기는 넣지 마세요.
   - ⚠️ 이 키는 비밀번호와 같아요. 다른 사람에게 보내거나 채팅에 붙여넣지 마세요.
   - `.env`는 `.gitignore`에 들어 있어서 GitHub에 올라가지 않습니다.

#### 5단계. 앱 실행

- Windows:
  ```
  .\.venv\Scripts\python -m streamlit run app.py
  ```
- Mac:
  ```
  .venv/bin/python -m streamlit run app.py
  ```

잠시 뒤 브라우저가 자동으로 열립니다. 안 열리면 주소창에 `http://localhost:8501` 을 입력하세요.
(처음 실행 때 이메일을 물어보면 그냥 Enter를 누르면 됩니다.)

#### 끄는 방법

PowerShell/터미널 창에서 `Ctrl + C`를 누르세요.

#### 다음부터는

1단계(폴더 이동) → 5단계(실행)만 하면 됩니다.

---

## 자주 바꾸는 설정

`web/lib/config.ts` 맨 위만 고치면 됩니다.

```ts
export const MODEL_NAME = "gpt-4.1-mini";      // 사용할 모델 (번역·하소연 공통)
export const PROMPT_FILE = "v2_1.txt";          // 번역 탭 프롬프트
export const VENT_PROMPT_FILE = "vent_v6.txt";  // 하소연 탭 로봇 한마디 프롬프트
export const TRANSLATE_MAX_CHARS = 2000;        // 번역 칸 최대 글자 수
```

- **새 프롬프트 시험하기**: 맨 위 `prompts/` 폴더에 새 파일(예: `prompts/v3.txt`)을 만들고, `PROMPT_FILE = "v3.txt"`로 바꾸세요. `web/prompts/`는 자동 복사본이라 직접 고치지 않아요.
- **화면 문구(흐르는 띠, 랜덤 예시 피드백)**: `web/lib/copy.ts`
- **하소연 고정 문구, 안전 단어 목록**: `web/lib/vent-rules.ts` (화면과 서버가 같이 써요)
- 이전 버전(Streamlit)의 설정은 `app.py` 맨 위에 그대로 있어요.

### 디자인 바꾸기

디자인 기준은 `DESIGN.md`에 정리되어 있어요. 흰 바탕에 검은 선, 형광 연두 포인트, 픽셀 글꼴 Mona12를 써요.

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 색·선·그림자·모서리·글자 크기, 버튼·종이·탭·캡슐·말풍선 | `web/app/globals.css` (맨 위 변수만 고치면 화면 전체가 같이 바뀌어요) |
| 맨 위 소개 영역 (큰 카피, 로봇 등장, 형광펜) + 스크롤하면 커지는 박스 | `web/components/landing/` |
| 번역 탭, '번역하기' 버튼 위 작은 로봇 | `web/components/translate/` |
| 하소연 탭 (화면, 구겨 던지기·불태우기 효과, 효과음) | `web/components/vent/` |
| 3D 로봇 화면별 설정 (메인·버튼·하소연) | `web/components/robot/Robot.tsx`의 `PRESETS` |
| 3D 로봇 그림 자체 | 원본은 따로 있는 robot-character 프로젝트 → 고쳐서 `hero/robot-character.js`에 복사 (그다음 `web/`으로는 자동 복사) |
| 링크 미리보기 이미지 | `web/app/opengraph-image.png` |

## 프롬프트 버전

| 파일 | 설명 |
|---|---|
| `prompts/v1.txt` | 처음 버전 |
| `prompts/v2.txt` | 과잉 차단이 생긴 시도 (번역해야 할 문장도 '너무 짧다'고 막음) |
| `prompts/v2_1.txt` | **현재 사용** |
| `prompts/vent_v1.txt` ~ `vent_v5.txt` | 하소연 탭 한마디의 이전 버전 |
| `prompts/vent_v6.txt` | 하소연 탭 한마디 **현재 사용** |

기존 버전 파일은 고치지 않고, 새 버전은 새 파일로 만듭니다.

## 측정하기

> 측정할 때마다 문장 수만큼 OpenAI를 호출해요 (크레딧이 쓰여요). 같은 문장도 실행할 때마다 답이 조금씩 달라질 수 있어요.

### 1) 프롬프트로 문장 번역해서 저장: `tests/run_baseline.py`

앱과 같은 모델·설정·키 읽는 방식·빈 입력 검사를 그대로 씁니다. 앱 코드는 바꾸지 않아요.

```
.\.venv\Scripts\python tests\run_baseline.py [프롬프트 파일] [결과 이름] [문장 파일]
```

- 예) 기존 21건을 v2_1로: `.\.venv\Scripts\python tests\run_baseline.py prompts/v2_1.txt v2_1_run`
- 예) 새 문장 10건을 v2_1로: `.\.venv\Scripts\python tests\run_baseline.py prompts/v2_1.txt new_v2_1 tests/new_sentences.csv`
- 결과는 `results/결과이름.csv`(엑셀용)와 `results/결과이름.md`(읽기용)로 저장돼요. 같은 이름이면 덮어써요.
- 인자를 모두 생략하면 v1 기준 기록과 같아요 (`prompts/v1.txt`, 21건 → `results/v1_baseline`).
- 문장 파일(`번호, 유형, 업무, 입력, 기대 동작` 열)을 주면 `기대 동작`, `실제 동작`, `일치 여부` 열이 추가돼요.
- 판정 칸(해석 통과, 질문 통과, 회신 통과, 쓸만함, 메모)은 비워 두고, 사람이 직접 채웁니다.

### 2) 결과 숫자 세기: `tests/measure_metrics.py`

결과 CSV를 읽기만 하고 고치지 않아요.

```
.\.venv\Scripts\python tests\measure_metrics.py results/v1_baseline.csv results/v2_1_run.csv
```

- 응답 건수, 고정 안내 문장(개인정보 / 짧은 입력) 건수, '가능한 뜻 2~3가지'가 그대로 찍힌 건수,
  되물을 질문의 개수·평균·중앙값·최대 자수(공백 포함)·60자 초과 개수를 표로 보여줘요.
- 파일 이름을 생략하면 `results/` 폴더의 CSV를 모두 읽어요.

## results 폴더

| 파일 | 내용 |
|---|---|
| `v1_baseline.*`, `v2_run.*`, `v2_1_run.*` | 기존 21건 측정 결과 (v1, v2, v2_1) |
| `new_v1.*`, `new_v2.*`, `new_v2_1.*` | 새 문장 10건 측정 결과 |
| `*_judged.csv` | 사람이 판정 칸을 채운 파일 |
| `blind/` | 버전을 가린 판정 자료 (어느 버전 응답인지 모르게 섞어서 판정) |
| `judging_rules.md` | 판정 기준과 변경 이력, 측정 조건 |

## 이런 안내가 뜨면

| 화면 안내 | 해결 방법 |
|---|---|
| 눈치챌 문장이 아직 없어요. 피드백을 입력해주세요. | 입력창에 피드백을 넣고 다시 누르세요. |
| API 키가 아직 없어요 | 배포 사이트는 Vercel 환경변수, 내 컴퓨터는 `web/.env.local`에 `OPENAI_API_KEY`가 있는지 확인하세요. |
| API 키가 올바르지 않아요 | 키를 다시 복사해 붙여넣으세요. 앞뒤 공백이 없어야 해요. Vercel에서 바꿨다면 다시 배포(Redeploy)해야 적용돼요. |
| 사용량 한도 / 크레딧 부족 | OpenAI 결제(Billing) 페이지에서 크레딧을 확인하세요. |
| 모델을 찾을 수 없어요 | `web/lib/config.ts`의 `MODEL_NAME`이 올바른지 확인하세요. |

## 배포하기 (Vercel)

1. https://vercel.com 에 GitHub 계정으로 로그인 → **Add New → Project** → `client-translator` 저장소 **Import**.
2. **Root Directory**를 `web`으로 고릅니다.
3. **Environment Variables**에 `OPENAI_API_KEY`와 본인 키를 넣습니다.
4. **Deploy**. 이후에는 GitHub `main`에 올릴 때마다 자동으로 다시 배포돼요. 다른 가지(branch)에 올리면 미리보기 주소가 따로 생겨요 (Vercel에 로그인해야 열려요).

- 키를 바꾸면 **Settings → Environment Variables**에서 고치고, **Deployments**에서 최신 배포를 **Redeploy**해야 적용돼요.
- 공개 주소라서 OpenAI 계정의 **Limits**에서 월 사용 한도를 정해두는 걸 추천해요.
- 글꼴(Mona12)은 사이트에 직접 실려 있어요. Material 아이콘만 Google Fonts에서 받아와요.

### 이전 버전 배포 (Streamlit Community Cloud)

이전 주소: https://client-translator.streamlit.app/ (무료 배포는 오래 방문이 없으면 잠들어서 Vercel로 옮겼어요)

1. 이 프로젝트를 GitHub 저장소에 올립니다. (`.env`는 자동으로 빠져요)
2. https://share.streamlit.io 에 GitHub 계정으로 로그인하고 **Create app**을 누릅니다.
3. 저장소와 브랜치를 고르고, **Main file path**에 `app.py`를 입력합니다.
4. **Advanced settings**를 열고:
   - **Python version**: 가능하면 3.14 (시험한 버전). 없으면 기본값을 고르세요.
   - **Secrets** 칸에 아래 형식으로 키를 넣습니다. 따옴표 안에 본인 키를 붙여넣으세요.
     ```toml
     OPENAI_API_KEY = "여기에-본인-키"
     ```
5. **Deploy**를 누르면 몇 분 뒤 앱이 열립니다.

- 배포 후에 키를 바꾸려면: 앱 화면 오른쪽 아래 **Manage app** → 점 세 개 → **Settings** → **Secrets**.
- 키는 GitHub에 절대 올리지 마세요. 배포 사이트의 Secrets에만 넣습니다.
- 앱은 Secrets를 먼저 읽고, 없으면 내 컴퓨터의 `.env`를 읽어요. 그래서 내 컴퓨터에서는 지금처럼 `.env`만 있으면 됩니다.
- 픽셀 글꼴(Mona12)과 3D 로봇 라이브러리(Three.js)는 인터넷(jsDelivr CDN)에서 불러와요. 이 주소가 막힌 환경에서는 글꼴이 기본 글꼴로 보이고 로봇 자리만 비어 있어요. 번역과 하소연 기능은 그대로 써요.

## 폴더 구성

```
client-translator/
├─ web/                 # ★ 지금 서비스 (Next.js, Vercel 배포)
│  ├─ app/              # 페이지(page.tsx), 공통 디자인(globals.css), 서버 쪽 창구(api/translate, api/vent)
│  ├─ components/       # landing(소개 영역), translate(번역 탭), vent(하소연 탭), robot(3D 로봇)
│  ├─ lib/              # 설정(config.ts), 화면 문구, 카드 나누기 규칙, 하소연 안전장치, AI 호출
│  ├─ prompts/          # 프롬프트 자동 복사본 (원본은 맨 위 prompts/)
│  ├─ public/fonts/     # Mona12 글꼴
│  ├─ scripts/          # 원본 → 복사본 맞추는 스크립트
│  └─ tests/            # 파이썬 버전과 결과가 같은지 확인하는 테스트 (npm test)
├─ prompts/             # AI에게 주는 지시문 원본 (번역 v1~v2_1, 하소연 vent_v1~v6. 버전별로 파일 추가)
├─ tests/               # 프롬프트 측정 스크립트 (파이썬)
├─ results/             # 측정 결과
├─ app.py               # 이전 버전 앱 본체 (Streamlit)
├─ styles.css           # 이전 버전 번역 탭 디자인
├─ hero/                # 이전 버전 소개 영역 + 3D 로봇 원본 복사본(robot-character.js, web/이 여기서 복사해 감)
├─ buddy/               # 이전 버전 '번역하기' 버튼 옆 작은 로봇
├─ vent/                # 이전 버전 하소연 탭
├─ .streamlit/config.toml # 이전 버전 색 테마
├─ requirements.txt     # 이전 버전·측정 스크립트용 파이썬 라이브러리
├─ assets/logo-mark.svg # 예전 로고 (지금은 쓰지 않음. 탭 아이콘은 👀)
├─ robot_test/, robot_test_app.py, robot_test_v2_app.py # 3D 로봇 시험용 (서비스와 별개)
├─ videos/              # 소개 영상 (Remotion)
├─ docs/screenshots/    # 화면 스크린샷
├─ DESIGN.md            # 디자인 기준
├─ CLAUDE.md            # 프로젝트 규칙
└─ README.md
```
