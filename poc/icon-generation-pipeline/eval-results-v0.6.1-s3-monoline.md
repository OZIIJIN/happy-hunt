# Icon Generation v0.6.1-s3 — Pure Monoline 실험 (샘플 5개, vs s2 / v0.6.0)

## 1. 실험 개요

- **질문**: 색/채움/음영을 모두 없애고 **단일 monoline 선화**로만 그렸을 때, 서로 다른 아이템의 시각 언어가 통일되는가?
  - s2의 질문("색을 잘 쓰는가?")과 다르다.
- **변경**: `FIXED_STYLE_SPEC`만 s2에서 monoline으로 통째로 교체했다. `promptVersion: "icon-v0.6.1-s3"` (커밋 `9997d31`)
- **고정 조건 (s2와 동일)**
  - 입력 5개 (커밋 `0da0088`의 `items.json` 샘플)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0
  - `buildIconPrompt()`: 한글 name / evidence / visual_description 그대로
  - 후처리
- **의도적으로 넣지 않은 것**
  - `icon_subject` 같은 영어 대표 실루엣 표현: 형태 문제가 남으면 s4 후보로 분리한다.
  - 피사체 크기 지시: s2에서 효과가 없어서 후처리 과제로 넘겼다.
- **로그**
  - 1차: `generation-run-v0.6.1-s3-sample5.log`
  - 2차(재실행): `generation-run-v0.6.1-s3-sample5-rerun.log`
  - 현재 `icon-v0.6.1-s3/` 이미지는 2차 결과다.
- **실행 환경**: Apple M4 / 24GB, Ollama 0.20.4 + `OLLAMA_LIBRARY_PATH` 임시 서버(11435), `caffeinate`

## 2. Style Spec (s3)

```text
minimal monoline collectible icon, pure outline drawing using a single dark line,
consistent monoline illustration style across all icons,
uniform stroke width, rounded line caps, rounded line joins,
single clear centered subject, clear and immediately recognizable silhouette,
preserve the subject's characteristic shape and proportions, simple geometric construction,
few meaningful details,
white interior, outline only, no color fills, no solid filled areas, no shading,
no gradients, no glossy highlights,
plain solid white background, no text, no logo,
designed to remain clear and recognizable at 64x64 pixels
```

s2에서 빠진 것:
- flat color fills / very subtle tonal shading
- muted low-saturation palette / 2 or 3 main colors / restrained accent color
- subject occupies 70 to 80 percent ... (피사체 크기 지시 3줄)

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.png" width="140" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.png" width="140" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.png" width="140" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.png" width="140" alt="수영 icon-v0.6.0"> |
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.png" width="140" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.png" width="140" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.png" width="140" alt="수영 icon-v0.6.1-s2"> |
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.png" width="140" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.png" width="140" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.png" width="140" alt="수영 icon-v0.6.1-s3"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.64.png" width="64" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.64.png" width="64" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.64.png" width="64" alt="수영 icon-v0.6.0"> |
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.64.png" width="64" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s2"> |
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.64.png" width="64" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s3"> |

## 4. 관찰

| 아이템 | s3 결과 | s2 대비 |
|---|---|---|
| 딸기 케이크 | 조각 케이크 선화 + 크림 소용돌이. **딸기만 빨간 면으로 채워졌다**(`no color fills` 위반, 전경 픽셀의 약 29%). 딸기가 체리처럼 보이는 건 그대로다 | 몸체는 깔끔한 선화가 됐다. 색 채움 위반 1건 |
| 책 | 펼쳐지려는 책 선화. 책 등과 페이지 겹이 보여서 s2의 "회색 패널"보다 책으로 잘 읽힌다 | ✅ 개선 |
| 강아지 | 귀/눈/코/입만 남은 선화. 코와 눈동자만 검은 면이다 | 유지. 선화로도 충분히 귀엽고 바로 읽힌다 |
| 노을 | **해가 사라지고 구름 윤곽만 남았다.** 노을보다는 구름이나 버섯으로 읽힌다 | ❌ 여전히 실패. 형태가 바뀌었을 뿐 정체성은 여전히 없다 |
| 수영 | 팔을 든 사람과 물결 선화. 5개 중 가장 명확하다 | ✅ 개선 (s2의 튜브 같은 물 형태가 사라졌다) |

- **세트 일관성은 지금까지 버전 중 가장 높다.** 선 굵기, 둥근 선 끝, 흰 내부, 흰 배경이 모두 같아서 같은 아이콘 세트로 보인다.
- **선 색은 완전히 통일되지는 않았다.** 강아지는 거의 검정(평균 RGB 14,19,23)이고, 나머지 4개는 남색(약 21,30,49 ~ 26,36,58)이다. `single dark line`만으로는 선 색이 고정되지 않는다.
- **색 채움 지시는 1건 위반됐다.** 딸기 케이크의 딸기에 빨간 면이 들어갔다. Content Prompt의 "빨간 딸기"(visual_description)가 Style Spec의 `no color fills`보다 강하게 작용한 것으로 보인다.
- **형태 문제는 Style과 별개로 남았다.** 노을은 v0.6.0, s2, s3 모두 정체성이 없다. 딸기도 세 버전 모두 체리처럼 보인다. 이 둘이 s4(`icon_subject` / 영어 대표 실루엣)의 직접적인 후보다.
- **64px에서는 선이 얇아진다.** 512px에서 3~4px 두께인 선이 64px에서는 0.5px 수준이 되어 흐려진다. 강아지와 수영은 읽히지만, 책과 노을은 윤곽이 약하다. Small-size Legibility 수동 평가에서 꼭 볼 항목이다.

## 5. 재현성 (같은 조건으로 2회 실행)

| 아이템 | 1차 latency | 2차 latency | 이미지 지표 (sat / highSat / top3 / area) |
|---|---|---|---|
| 딸기 케이크 | 69.6s | 67.5s | 0.65 / 0.697 / 0.652 / 0.063 — 1·2차 동일 |
| 책 | 74.9s | 82.9s | 0.496 / 0.48 / 0.69 / 0.041 — 동일 |
| 강아지 | 74.7s | 81.2s | 0.509 / 0.48 / 0.755 / 0.04 — 동일 |
| 노을 | 68.7s | 76.8s | 0.453 / 0.367 / 0.668 / 0.022 — 동일 |
| 수영 | 67.8s | 71.1s | 0.549 / 0.579 / 0.663 / 0.039 — 동일 |

- **seed 42 고정에서 이미지 지표 8개가 5개 모두 소수점까지 같았다.**
  - 같은 조건이면 같은 이미지가 나온다고 볼 수 있다.
  - 1차 이미지 파일이 남아 있지 않아서 픽셀 단위 비교는 하지 못했다.
- latency는 실행마다 아이템당 2~8초 정도 차이가 난다. 생성 결과가 아니라 머신 상태에 따른 변동이다.

## 6. 자동 지표

| 지표 | v0.6.0 | s2 | s3 | 비고 |
|---|---|---|---|---|
| Success Rate | 100% | 100% | 100% | |
| Latency p50 / p95 | 68.9s / 76.1s | 78.7s / 79.0s | 76.8s / 82.9s (2차), 69.6s / 74.9s (1차) | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8 / 10.8 / 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 351.6 / 110.8 / 3.8KB | 337.8 / 104.4 / 3.7KB | 376.8 / 114.0 / 3.7KB | |
| Mean Saturation | 0.547 | 0.250 | 0.531 | ⚠️ 아래 참고 |
| High Saturation Pixel Ratio | 0.436 | 0.051 | 0.521 | ⚠️ 아래 참고 |
| Top-3 Color Coverage | 0.638 | 0.674 | 0.686 | 소폭 ↑ |
| Foreground Color Count | 10.4 | 9.6 | 12.8 | 안티앨리어싱된 선 가장자리가 색 bin으로 잡힘 |
| Foreground Area Ratio* | 0.186 | 0.184 | 0.041 | ⚠️ 비교 불가: 선 픽셀만 전경 |
| Center Offset | 0.033 | 0.041 | **0.026** | 가장 중앙에 가깝다 |
| Background Purity | 0.988 | 0.986 | **0.998** | 가장 깨끗하다 |

**⚠️ s3에서는 채도 지표가 의미를 잃는다.**
- Mean Saturation 0.53은 "색이 쨍하다"는 뜻이 아니다.
- **남색 선** 때문에 생긴 값이다. 예를 들어 RGB(21,30,49)는 HSV saturation이 0.57이다.
- HSV saturation은 어두운 색에서 작은 색 차이도 크게 키운다.
- 딸기 케이크만 빨간 딸기 면이 실제 채도로 잡혔다(빨간 픽셀 4,761개).
- 선화 스타일을 계속 쓰면, 채도 지표를 밝기를 반영한 chroma(`(max−min)/255`)로 바꾸거나 어두운 픽셀을 제외해야 한다. 이번에는 지표를 추가하지 않았다.

**⚠️ Foreground Area Ratio도 비교할 수 없다.**
- monoline은 흰 내부가 배경으로 잡혀서 선 픽셀만 전경이 된다(0.04).
- 피사체 크기를 보려면 bounding box 기준 지표가 필요하다. 후처리 crop을 할 때 같이 다룬다.

## 7. 파일명 인코딩 수정

- 1차 실행에서 `.png`(512)와 `.64.png` 파일명의 한글이 **NFD(자모 분리)**로 저장됐다.
  - macOS `sips`가 `--out` 파일명을 NFD로 바꾸기 때문이다.
  - Node가 쓰는 `.raw.png`와 `.json`은 NFC라서, 같은 아이템 안에서 파일명 인코딩이 섞였다.
- `generate-icons.ts`를 고쳤다(`sipsTo()`).
  - `sips`는 ASCII 임시 파일로 저장한다.
  - Node가 그 파일을 NFC 경로로 rename한다.
  - 2차 실행에서 21개 파일이 모두 NFC인 것을 확인했다.
- 참고: 파일명을 고친 뒤에도 "다른 곳에 붙여넣기가 안 된다"는 문제는 남아 있다. 파일 자체는 정상 PNG라서 복사 방식(파일 참조 vs 이미지 데이터) 쪽 원인으로 보고 확인 중이다.

## 8. 판단

- **"선화만으로 세트 일관성이 확보되는가?" → 예.** 지금까지 버전 중 가장 한 세트처럼 보인다. 책과 수영은 s2보다 대상이 잘 읽힌다.
- 남은 문제는 세 가지다.
  1. **선 색 미세 불일치** (검정 vs 남색): Style Spec에서 선 색을 명시하면 해결될 수 있다.
  2. **색 채움 위반** (딸기 케이크): Content Prompt의 색 표현이 Style을 이긴 경우다.
  3. **형태/정체성 문제** (노을, 딸기): 스타일과 무관하다 → s4 `icon_subject` 실험 후보
- 64px 가독성(선이 얇아짐)과 "행복 수집" 감정성(너무 심심한지)은 수동 평가로 판단한다. 감정성이 부족하면 그다음에 monoline + accent color 1개를 실험한다.

## 9. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s2 | | | | | |
| 딸기 케이크 | s3 | | | | | |
| 책 | s2 | | | | | |
| 책 | s3 | | | | | |
| 강아지 | s2 | | | | | |
| 강아지 | s3 | | | | | |
| 노을 | s2 | | | | | |
| 노을 | s3 | | | | | |
| 수영 | s2 | | | | | |
| 수영 | s3 | | | | | |
