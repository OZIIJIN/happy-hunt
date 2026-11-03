# Icon Generation v0.6.1-s2 — Style Spec 개편 실험 (샘플 5개, vs v0.6.0 baseline)

## 1. 실험 개요

- **목적**: v0.6.0에서 관찰한 문제 5가지를 **Fixed Style Spec만 수정**해서 개선한다.
  1. 아이콘마다 그림 언어가 달라 한 세트처럼 보이지 않음
  2. glossy highlight / gradient / shading 때문에 클립아트 느낌이 남
  3. 색이 쨍하고 아이콘마다 palette가 따로 놈
  4. `simple rounded silhouette` 때문에 대상 고유 형태가 rounded blob으로 뭉개짐
  5. 피사체가 작아 64px에서 recognizability가 떨어짐
- **고정 조건**: 입력 5개(v0.6.0과 동일한 `items.json` 샘플, 커밋 `0da0088`), `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0, Content Prompt, 후처리
- **로그**: `generation-run-v0.6.1-s2-sample5.log` (v0.6.0 지표는 `metrics-icon-v0.6.0.log`, `--analyze`로 같은 기준에서 다시 계산)
- **실행 환경**: Apple M4 / 24GB, Ollama 0.20.4 + `OLLAMA_LIBRARY_PATH` 임시 서버(11435), `caffeinate`로 절전 방지
- **버전 체계**: v0.6.1은 Style Spec 확정 단계이고, 시도마다 revision을 붙인다.
  - s1: 색상 규칙 3줄만 추가 → `eval-results-v0.6.1-s1-muted-palette.md` (이미지 없음, 기록만)
  - **s2: 28항목 전면 개편 (이 문서)**
  - 채택한 revision이 v0.6.1 최종 Style Spec이 된다.

## 2. Style Spec 변경

v0.6.0 (11개 항목):

```text
2D collectible game icon, single centered subject, simple rounded silhouette, clean shape,
minimal small details, soft simple shading, consistent lighting, plain solid white background,
no text, no logo, designed to remain recognizable at small UI sizes
```

v0.6.1-s2 (28개 항목, 6개 그룹):

| 그룹 | 항목 |
|---|---|
| 그림 언어 | modern minimal collectible icon / consistent flat illustration style across all icons / single clear centered subject |
| 크기·배치 | subject fills most of the canvas / occupies about 70 to 80 percent of the image width or height / minimal unnecessary empty space |
| 형태 | accurate and immediately recognizable silhouette / preserve characteristic shape and proportions / **do not simplify into a generic rounded blob** / clean geometric forms / minimal but meaningful details |
| 렌더링 | flat color fills / very subtle tonal shading only / no glossy highlights / no shiny reflections / no strong gradients / no heavy dark outlines / thin low-contrast outlines when needed |
| 색상 | muted low-saturation palette / limit to 2 or 3 main colors / mostly neutral or desaturated base colors / one restrained accent color for the defining feature / avoid vivid candy-like colors |
| 배경·UI | plain solid white background / no text / no logo / clear and recognizable at 64x64 pixels |

`simple rounded silhouette`와 `soft simple shading`은 빠졌다.

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.png" width="140" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.png" width="140" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.png" width="140" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.png" width="140" alt="수영 icon-v0.6.0"> |
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.png" width="140" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.png" width="140" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.png" width="140" alt="수영 icon-v0.6.1-s2"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.0 | <img src="generated-icons/icon-v0.6.0/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/02-책.64.png" width="64" alt="책 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/04-노을.64.png" width="64" alt="노을 icon-v0.6.0"> | <img src="generated-icons/icon-v0.6.0/05-수영.64.png" width="64" alt="수영 icon-v0.6.0"> |
| icon-v0.6.1-s2 | <img src="generated-icons/icon-v0.6.1-s2/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/02-책.64.png" width="64" alt="책 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s2"> | <img src="generated-icons/icon-v0.6.1-s2/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s2"> |

## 4. 자동 지표 비교 (ALL, 512px asset)

| 지표 | v0.6.0 | v0.6.1-s2 | 변화 | 의도한 방향 |
|---|---|---|---|---|
| Mean Saturation | 0.547 | **0.250** | −0.297 | ↓ ✅ |
| Saturation p90 | 0.721 | 0.460 | −0.261 | ↓ ✅ |
| High Saturation Pixel Ratio | 0.436 | **0.051** | −0.385 | ↓ ✅ |
| Top-3 Color Coverage | 0.638 | 0.674 | +0.036 | ↑ (소폭) |
| Foreground Color Count | 10.4 | 9.6 | −0.8 | ↓ (소폭) |
| Foreground Area Ratio* | 0.186 | **0.184** | −0.002 | ↑ ❌ 변화 없음 |
| Center Offset | 0.033 | 0.041 | +0.008 | 유지 |
| Background Purity | 0.988 | 0.986 | −0.002 | 유지 |

- `*` Foreground Area Ratio는 흰 배경 임계값으로 전경을 나누기 때문에 흰 크림, 연회색 페이지처럼 밝은 피사체 부분을 배경으로 잡는다. 절대적인 피사체 크기가 아니라 **버전 간 비교용 보조지표**로만 본다.

category별 핵심 지표 (v0.6.1-s2). 샘플 5개라 category마다 1개씩이고 PLACE는 없다. 100개 확장부터 의미 있는 비교가 된다.

| 지표 | ALL | FOOD | PLACE | OBJECT | NATURE | ANIMAL | ACTIVITY |
|---|---|---|---|---|---|---|---|
| n | 5 | 1 | 0 | 1 | 1 | 1 | 1 |
| Success Rate | 100% | 100% | - | 100% | 100% | 100% | 100% |
| Latency p50 / p95 (s) | 78.7 / 79.0 | 67.9 / 67.9 | - | 75.2 / 75.2 | 79.0 / 79.0 | 79.0 / 79.0 | 78.7 / 78.7 |
| Mean Saturation | 0.250 | 0.287 | - | 0.119 | 0.371 | 0.136 | 0.336 |
| High Saturation Pixel Ratio | 0.051 | 0.106 | - | 0 | 0.151 | 0 | 0 |
| Top-3 Color Coverage | 0.674 | 0.620 | - | 0.797 | 0.553 | 0.660 | 0.740 |
| Foreground Area Ratio* | 0.184 | 0.161 | - | 0.163 | 0.209 | 0.218 | 0.169 |
| Center Offset | 0.041 | 0.051 | - | 0.043 | 0.016 | 0.006 | 0.089 |
| Background Purity | 0.986 | 0.998 | - | 0.940 | 0.998 | 0.996 | 0.998 |

참고로 v0.6.1-s1(색상 3줄만 추가)의 Mean Saturation은 0.374였다. 이번 개편은 그보다 채도를 더 낮췄다.

아이템별:

| 아이템 | sat (0.6.0→0.6.1) | highSat | top3 | area | 비고 |
|---|---|---|---|---|---|
| 딸기 케이크 | 0.642 → 0.287 | 0.694 → 0.106 | 0.573 → 0.620 | 0.158 → 0.161 | satP90 0.73 유지: 딸기만 accent로 남음 |
| 책 | 0.453 → 0.119 | 0.046 → 0 | 0.863 → 0.797 | 0.203 → 0.163 | Background Purity 0.94. 연회색 페이지가 배경 판정 구간에 들어가서 생긴 측정 한계 |
| 강아지 | 0.393 → 0.136 | 0.003 → 0 | 0.627 → 0.660 | 0.195 → 0.218 | 가장 크게 그려짐 |
| 노을 | 0.672 → 0.371 | 0.946 → 0.151 | 0.477 → 0.553 | 0.213 → 0.209 | 여전히 색이 가장 많다(13색) |
| 수영 | 0.577 → 0.336 | 0.493 → 0 | 0.648 → 0.740 | 0.163 → 0.169 | |

## 5. 관찰 (문제 5가지 기준)

| v0.6.0 문제 | v0.6.1-s2 결과 |
|---|---|
| 1. 그림 언어 불일치 | ✅ 5개 모두 flat fill + 외곽선 + 저채도로 한 세트처럼 보인다 |
| 2. glossy / gradient | ✅ 대부분 사라졌다. 딸기에 작은 하이라이트 1개, 노을 하늘에 그라데이션이 남았다 |
| 3. 쨍한 색 / 제각각 palette | ✅ 가장 확실히 개선됐다(highSat 0.44 → 0.05). 딸기만 포인트 색으로 남은 건 의도대로다 |
| 4. rounded blob | ⚠️ 아이템마다 다르다 |
| 5. 피사체가 작음 | ❌ **"70~80%를 채워라" 지시가 먹히지 않았다.** Foreground Area 0.186 → 0.184 |

4번 rounded blob은 아이템마다 결과가 갈렸다.
- 수영: 사람 동작과 물결로 가장 크게 좋아졌다.
- 케이크: 조각 케이크의 각진 형태가 나왔다.
- **노을: 오히려 나빠졌다.** 반원 돔에 회색 원과 베이지 띠가 들어가서, 해와 하늘이라기보다 돔이나 버섯처럼 보인다. 색을 빼라는 규칙 때문에 해의 노랑이 회색으로 바뀌면서 정체성 단서가 사라졌다.
- 책: 회색 책인데 폴더나 문처럼도 읽힌다. 저채도 규칙 때문에 단서가 줄었다.

그 밖에 관찰한 점:
- **외곽선은 지시와 반대로 갔다.** `no heavy dark outlines`, `thin low-contrast outlines`를 넣었는데 5개 모두 어두운 외곽선이 더 또렷해졌다. 64px에서는 이 외곽선이 오히려 형태 구분을 돕는다.
- **채도를 낮추면 정체성 단서가 지워진다.** 노을과 책은 색이 아이템을 알아보는 핵심 단서였는데 그게 사라졌다. 반면 딸기 케이크와 수영은 형태 단서가 충분해서 저채도에서도 잘 읽힌다.
- 강아지는 아래가 잘린 흉상 구도가 됐다(자연스럽고 크게 보임).

## 6. 운영 지표

| 지표 | v0.6.0 | v0.6.1-s2 |
|---|---|---|
| 성공 / 실패 | 5 / 0 | 5 / 0 |
| Latency p50 / p95 / max | 68.9s / 76.1s / 76.1s | 78.7s / 79.0s / 79.0s |
| Cold Start (첫 아이템) | 64.5s (모델 이미 로드됨) | 67.9s (모델 로드 4.7s 포함) |
| Peak Memory p50 / p95 / max | 10.8GB (서버 로그에서 수동 확인, metadata 미기록) | 10.8GB / 10.8GB / 10.8GB |
| Raw 1024px / 512 asset / 64 preview 평균 | 351.6KB / 110.8KB / 3.8KB | 337.8KB / 104.4KB / 3.7KB |

프롬프트가 11항목에서 28항목으로 길어졌지만 latency는 같은 범위다. 아이템당 +3~10초 정도는 이 머신의 실행 간 변동 범위로 본다.

## 7. 판단

- **색상과 그림 언어 통일은 성공했다.** 자동 지표(채도 −0.30, 고채도 픽셀 −0.39)와 육안 모두 일관된다.
- **피사체 크기 지시는 모델이 따르지 않는다.** 프롬프트로 해결되지 않으므로, 후처리에서 전경 bounding box 기준으로 crop하고 padding을 넣는 방식이 필요해 보인다. 설계 문서 11절의 "빈 여백 정리"에 해당한다.
- **저채도를 모든 아이템에 똑같이 적용하면 색이 정체성인 아이템(노을, 단색 사물)이 깨진다.** 100개로 확장하면 NATURE에서 이 문제가 집중될 가능성이 크다. category별 지표와 수동 평가에서 확인해야 한다.
- 외곽선 관련 지시는 실제 결과와 반대로 나왔다. 64px 가독성에는 도움이 되니 지시를 빼거나 반대로 바꾸는 것을 검토할 만하다.

## 8. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | v0.6.0 | | | | | |
| 딸기 케이크 | v0.6.1-s2 | | | | | |
| 책 | v0.6.0 | | | | | |
| 책 | v0.6.1-s2 | | | | | |
| 강아지 | v0.6.0 | | | | | |
| 강아지 | v0.6.1-s2 | | | | | |
| 노을 | v0.6.0 | | | | | |
| 노을 | v0.6.1-s2 | | | | | |
| 수영 | v0.6.0 | | | | | |
| 수영 | v0.6.1-s2 | | | | | |
