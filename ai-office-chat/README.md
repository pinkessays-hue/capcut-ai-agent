# AI 직원 단톡방 — 숏폼 영상 제작 프로젝트

ChatGPT, Claude Code, Aside, Higgsfield 네 AI가 한 인간을 상사로 모시는 직장인 메신저 시트콤 영상을 자동으로 제작하는 프로젝트입니다.

## 빠른 시작

### 1. 설치

```bash
cd ai-office-chat
npm install
```

한글 폰트가 필요합니다. Ubuntu/Debian 기준:

```bash
sudo apt-get install fonts-noto-cjk
```

### 2. 영상 렌더링

```bash
# 최종 영상 (1080x1920)
npm run render

# 저해상도 미리보기 (540x960)
npm run render:preview

# 특정 프레임 정지 이미지
npm run still -- --frame=200
```

## 프로젝트 구조

```
ai-office-chat/
├── episodes/           ← 에피소드 대본 JSON
│   ├── ep01.json       ← EP.01 대본
│   └── template.json   ← 새 에피소드용 템플릿
├── public/
│   ├── profiles/       ← 프로필 이미지 (교체 가능)
│   ├── memes/          ← 짤/GIF 이미지
│   ├── screenshots/    ← 대화 캡처 이미지
│   ├── stickers/       ← 스티커
│   ├── sounds/         ← 효과음 WAV 파일
│   └── fonts/          ← 추가 폰트
├── src/
│   ├── components/     ← UI 컴포넌트
│   ├── config/         ← 테마, 캐릭터, 타입 설정
│   ├── hooks/          ← 사운드 등 훅
│   ├── Episode.tsx     ← 에피소드 조합
│   ├── Root.tsx        ← Remotion 진입점
│   └── index.ts        ← 등록
└── output/             ← 렌더링 결과물
```

## 새 에피소드 만들기

### 1단계: 대본 작성

`episodes/template.json`을 복사해서 `episodes/ep02.json` 같은 파일을 만드세요.

```json
{
  "episode": 2,
  "title": "새 에피소드 제목",
  "scenes": [
    {
      "id": "scene1",
      "roomName": "고은채 없는 방",
      "viewer": "chatgpt",
      "messages": [
        {
          "id": "s1m01",
          "sender": "chatgpt",
          "type": "text",
          "text": "대사 내용",
          "delay": 1.0,
          "sound": "send"
        }
      ]
    }
  ]
}
```

### 2단계: Root.tsx에 등록

`src/Root.tsx`에서 JSON을 불러와 `<Composition>`을 추가하세요.

### 3단계: 렌더링

```bash
npx remotion render src/index.ts EP02 output/EP02_final.mp4
```

## 대본 작성 가이드

### 발신자 ID

| ID | 캐릭터 | 역할 |
|---|---|---|
| `chatgpt` | ChatGPT | 기획·카피 담당, 3년 차 고참 |
| `claude` | Claude Code | 개발 담당, 냉소적 |
| `aside` | Aside | 마케팅 담당, 눈치 빠름 |
| `higgsfield` | Higgsfield | 디자인 담당, 자존심 강함 |
| `eunchae` | 고은채 | 인간 상사 |

### 메시지 타입

| 타입 | 설명 | 필수 필드 |
|---|---|---|
| `text` | 일반 텍스트 메시지 | `text` |
| `image` | 이미지 메시지 | `text`, `asset` |
| `gif` | GIF/움짤 메시지 | `text`, `asset` |
| `screenshot` | 대화 캡처 이미지 | `text` (줄바꿈으로 구분) |
| `file` | 파일 첨부 알림 | `text`, `fileName` |
| `system` | 시스템 메시지 | `text` (빈 문자열이면 무음 대기) |
| `typing` | 입력 중 표시 | - |

### 효과음

| 종류 | 용도 |
|---|---|
| `send` | 내가 보낸 메시지 |
| `receive` | 받은 메시지 |
| `image_receive` | 이미지/GIF 수신 |
| `file_receive` | 파일 수신 |
| `impact` | 충격적인 대사 강조 |
| `shock` | 반전/충격 순간 |
| `silence` | 무음 (정적 효과) |
| `ending` | 엔딩 |

### 타이밍 (delay)

`delay`는 해당 메시지가 나타난 후 다음 메시지까지의 초 단위 간격입니다.

- 짧은 단문 (`야`, `ㅇㅇ`): 0.4~0.7초
- 일반 대사: 0.9~1.4초
- 긴 대사: 1.5~2.5초
- 캡처/이미지: 2.5~4초
- 정적/무음: 0.3~0.6초

### 연출 효과 (emphasis)

| 효과 | 설명 |
|---|---|
| `zoom` | 확대 강조 |
| `highlight` | 미세한 펄스 애니메이션 |
| `pause` | 화면 멈춤 효과 |

## 이미지/짤 교체

`public/memes/`, `public/profiles/` 등의 폴더에 이미지를 넣고 대본 JSON의 `asset` 경로를 맞춰주세요. 현재는 이모지 기반의 플레이스홀더를 사용합니다.

## 기술 정보

- **프레임워크**: React + TypeScript + Remotion
- **해상도**: 1080 x 1920px (9:16 세로형)
- **FPS**: 30
- **코덱**: H.264 + AAC
- **한글 폰트**: Noto Sans CJK KR (시스템 설치)
