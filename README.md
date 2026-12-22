# GIJO Talk

인터넷 없이 쓰는 여행 회화와 일정표 앱입니다. 앱 화면에는 **GIJO Tour** 라는 이름으로 나옵니다.

- **바로 열기**: https://gijotour.github.io/gijotalk/ (첫 화면에서 비밀번호를 넣어야 열립니다)
- **소개**: https://gijo.co.kr/talk

## 들어 있는 것

| 자리 | 내용 |
|---|---|
| 배우기 | 상황별 만남 대화, 단원 학습, 내 단어장 |
| 회화 | 필리핀어(타갈로그)·영어·베트남어 문장 검색, 발음 듣기와 따라 말하기 |
| 일정 | 엑셀·텍스트 파일이나 구글시트로 넣는 여행 일정표 |
| 긴급 | 누르면 큰 글씨와 소리로 보여 주는 전광판 |
| 게임 | GIJO Drink, GIJO Arcade, 카지노 룰 연습판 |
| 도구 | 환율·팁 계산기, 출국 체크리스트, 입국 서류 안내 |

발음은 출국 전에 와이파이에서 **받기**를 한 번 눌러 두어야 인터넷 없이 재생됩니다.

## 실행과 검사

Node.js 22를 씁니다.

```bash
npm ci
npm run dev           # http://localhost:3000

npm run lint          # 타입 검사
npm test              # vitest
npm run audio:check   # 문장과 소리 파일이 맞는지 확인
npm run build
```

AI 맞춤 회화와 사진 번역까지 쓰려면 `GEMINI_API_KEY`를 환경변수로 넣고 실행합니다. 없어도 나머지 기능은 모두 동작합니다.
환경변수의 이름과 뜻은 `.env.example`에 있습니다. `.env` 파일은 자동으로 읽지 않습니다. 키는 저장소에 올리지 않습니다.

## 배포

`main`에 푸시하면 GitHub Pages가 바로 배포합니다(`.github/workflows/pages.yml`). `main`이 곧 운영입니다.
Pages에는 서버가 없어서 AI 맞춤 회화, 사진 번역, 사용 기록은 단추째로 빠집니다. 서버까지 올리는 방법은 [DEPLOY.md](DEPLOY.md)에 있습니다.

## 폴더

| 자리 | 내용 |
|---|---|
| `src/components/` | 화면 |
| `src/data/` | 회화 문장, 단원 어휘, 만남 대화 |
| `src/utils/` | 일정표 읽기, 오프라인 저장, 잠금 |
| `src/config.ts` | 화면에 내보낼 나라 |
| `public/audio/` | 발음 소리 파일. 저장소에 함께 올려야 배포됩니다 |
| `public/game/` | [gijodrink](https://github.com/gijotour/gijodrink)와 [gijoarcade](https://github.com/gijotour/gijoarcade)의 사본. 게임을 고치면 양쪽을 함께 고칩니다 |
| `public/sw.js` | 오프라인 캐시 |
| `scripts/` | 소리 파일 만들기와 검사, 일정표 양식, 비밀번호 바꾸기 |
| `server.ts` | AI 기능용 서버. Pages 배포에는 들어가지 않습니다 |

## 다른 문서

- [TRAVELER_GUIDE.md](TRAVELER_GUIDE.md): 여행자에게 보내는 안내문
- [DEPLOY.md](DEPLOY.md): 배포와 운영
- [docs/VOCAB_PLAN.md](docs/VOCAB_PLAN.md): 단원 학습 설계
- `*_REVIEW.md`: 회화 문장 검수 요청서
