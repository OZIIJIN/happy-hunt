# Icon Generation v0.6.1-s4 — Cute Rounded Filled Style 실험 (샘플 5개, vs s2 / s3)

## 1. 실험 개요

- **s3의 문제**: 세트 일관성은 높았지만 "정확한 선화 아이콘"이라 딱딱하고 안 귀여웠다.
  - 선이 길고 날씬하다.
  - 내부가 비어 차갑고 심심하다.
  - 형태를 정확히 설명하려다 귀여운 데포르메가 빠졌다.
- **s4의 질문**: "통통한 실루엣 + 채워진 면 + 두꺼운 둥근 외곽선 + 적은 디테일"의 귀여운 게임 아이콘으로 바꾸면, 세트 일관성을 유지하면서 수집하고 싶은 느낌이 생기는가?
- **변경**: `FIXED_STYLE_SPEC`만 통째로 교체했다. `promptVersion: "icon-v0.6.1-s4"`
- **고정 조건 (s2/s3와 동일)**
  - 입력 5개 (커밋 `0da0088`의 `items.json` 샘플)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0
  - `buildIconPrompt()`: 한글 name / evidence / visual_description 그대로
  - 후처리
- **의도적으로 넣지 않은 것**
  - 아이템별 연출 지시(짧고 통통한 조각 케이크, 닫힌 책, 둥근 해 + 지평선 등)와 `icon_subject`
  - 이건 Content Prompt를 바꾸는 일이라 Style Spec 단일 변수 원칙에서 분리한다.
- **로그**: `generation-run-v0.6.1-s4-sample5.log`
- 파일명은 21개 모두 NFC다(`sipsTo()` 수정 반영).

## 2. Style Spec (s4)

```text
cute rounded collectible game icon, single centered subject, soft chubby silhouette,
simple and adorable proportions, minimal simplified details, thick rounded outline,
clean filled shapes, flat or very subtle shading,
consistent cute illustration style across all icons,
2 to 3 soft muted colors, one small accent color only when needed,
avoid realistic structure, avoid complex inner lines, avoid sharp corners,
plain solid white background, no text, no logo, clear and recognizable at 64x64 pixels
```

s3에서 빠진 것:
- pure outline drawing / outline only / white interior / uniform stroke width
- preserve the subject's characteristic shape and proportions: 너무 정확한 형태를 강제한다고 봤다.
- few meaningful details: "meaningful"이 오히려 디테일을 늘릴 수 있다고 봤다.

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.png" width="140" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.png" width="140" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.png" width="140" alt="수영 icon-v0.6.1-s2"> |
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.png" width="140" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.png" width="140" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.png" width="140" alt="수영 icon-v0.6.1-s3"> |
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.png" width="140" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.png" width="140" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.png" width="140" alt="수영 icon-v0.6.1-s4"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.64.png" width="64" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s2"> |
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.64.png" width="64" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s3"> |
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.64.png" width="64" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s4"> |

## 4. 관찰

| 아이템 | s4 결과 | 평가 |
|---|---|---|
| 딸기 케이크 | 통통한 조각 케이크 + 크림 + 딸기. **케이크 몸체에 볼터치와 웃는 입이 생겼다** | ✅ 귀여움은 크게 늘었다. ⚠️ 요청하지 않은 의인화. 딸기가 체리처럼 보이는 건 그대로다 |
| 책 | 펼쳐진 책, 연회색/크림 면 + 두꺼운 외곽선, 작은 라벨 | ⚠️ 형태는 책인데 색이 거의 없어서(sat 0.06) 5개 중 가장 밋밋하다. "닫힌 책"은 되지 않았다 |
| 강아지 | 큰 얼굴, 작은 몸, 앉은 전신, 점눈과 볼터치 | ✅ 5개 중 가장 좋다. 원하던 방향(큰 얼굴/작은 몸/단순한 눈) 그대로다 |
| 노을 | **웃는 얼굴이 있는 분홍→노랑 구름 캐릭터** | ❌ 노을이 아니라 "귀여운 구름"이 됐다. 해도 지평선도 없다 |
| 수영 | 물 위로 두 팔을 든 웃는 사람 + 둥근 물웅덩이 | ✅ 귀엽고 활동으로 바로 읽힌다 |

- **"cute"가 의인화를 불러온다.** 생물이 아닌 케이크와 노을에 얼굴(눈/입/볼터치)이 붙었다.
  - 귀여움은 늘지만 아이템 정체성은 흐려진다. 노을은 아예 다른 대상이 됐다.
  - 의인화를 원하지 않으면 `no face on non-living objects` 같은 금지 문구가 필요하다. 이건 다음 revision 후보다.
- **세트 일관성은 유지됐다.** 두꺼운 둥근 외곽선, 채워진 면, 볼터치, 흰 배경이 반복돼서 한 세트로 보인다.
  - 외곽선 색은 회갈색, 보라갈색, 갈색으로 아이템마다 조금씩 다르다.
- **"수집하고 싶은 느낌"은 s2/s3보다 확실히 강하다.** 강아지, 수영, 케이크는 게임 수집 아이콘에 가깝다.
- **64px 가독성이 s3보다 좋다.** 채워진 면과 두꺼운 외곽선 덕분에 실루엣이 덩어리로 남는다. 다만 책은 색이 옅어서 64px에서 흐릿하다.
- **형태/정체성 문제는 여전히 Style 밖에 있다.**
  - 노을: v0.6.0부터 s4까지 매번 다른 덩어리가 나온다.
  - 딸기: 매번 체리처럼 보인다.
  - Content Prompt(`icon_subject`) 실험이 필요하다는 근거가 더 강해졌다.

## 5. 자동 지표

| 지표 | s2 | s3 | s4 | 비고 |
|---|---|---|---|---|
| Success Rate | 100% | 100% | 100% | |
| Latency p50 / p95 | 78.7s / 79.0s | 76.8s / 82.9s | 69.9s / 74.1s | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8 / 10.8 / 10.8GB | 10.8 / 10.8 / 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 337.8 / 104.4 / 3.7KB | 376.8 / 114.0 / 3.7KB | 369.5 / 116.2 / 4.1KB | |
| Mean Saturation | 0.250 | (0.531, 선 색 왜곡) | 0.267 | s2와 같은 저채도 수준 |
| Saturation p90 | 0.460 | (0.863) | 0.419 | |
| High Saturation Pixel Ratio | 0.051 | (0.521) | **0.030** | 가장 낮다. 딸기 케이크만 0.15 |
| Top-3 Color Coverage | 0.674 | 0.686 | 0.627 | 소폭 ↓. 노을 0.50, 강아지 0.57 (그라데이션과 볼터치) |
| Foreground Color Count | 9.6 | 12.8 | 12.6 | |
| Foreground Area Ratio* | 0.184 | (0.041, 선만 전경) | **0.203** | 채워진 면이라 비교 가능. s2보다 소폭 ↑ |
| Center Offset | 0.041 | 0.026 | 0.041 | |
| Background Purity | 0.986 | 0.998 | 0.985 | 책 0.951 (연회색 면이 배경 판정 구간에 걸림) |

- s4는 채워진 면 스타일이라 채도와 Foreground Area 지표를 다시 s2와 비교할 수 있다. s3은 선화라서 이 지표들이 왜곡됐다.
- 색 정책(저채도, 고채도 최소)은 s2 수준으로 지켜졌다. 피사체 크기는 여전히 0.20 수준이라 후처리 crop 과제는 그대로다.

## 6. 판단

- **방향 자체는 s4가 원하는 쪽에 가장 가깝다.** 귀여움과 수집 욕구는 s2/s3보다 확실히 좋아졌고, 세트 일관성도 유지됐다.
- 다음 revision(s5)에서 Style Spec으로 다룰 수 있는 것:
  1. **비생물 의인화 억제**: 케이크와 노을의 얼굴. 원하는 방향인지 먼저 결정해야 한다. 펫 게임이라 의도적으로 살릴 수도 있다.
  2. **외곽선 색 고정**: 회갈/보라갈/갈색이 섞인다.
- Style 밖의 과제:
  - 노을/딸기 정체성: Content Prompt `icon_subject` 실험
  - 피사체 크기: 후처리 crop
- 책처럼 색이 아이템을 알아보는 단서인 대상은 저채도에서 밋밋해진다. 100개 확장에서 OBJECT category를 따로 볼 항목이다.

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s3 | | | | | |
| 딸기 케이크 | s4 | | | | | |
| 책 | s3 | | | | | |
| 책 | s4 | | | | | |
| 강아지 | s3 | | | | | |
| 강아지 | s4 | | | | | |
| 노을 | s3 | | | | | |
| 노을 | s4 | | | | | |
| 수영 | s3 | | | | | |
| 수영 | s4 | | | | | |
