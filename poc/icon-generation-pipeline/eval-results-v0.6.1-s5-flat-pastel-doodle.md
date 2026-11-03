# Icon Generation v0.6.1-s5 — Flat Pastel Doodle 실험 (샘플 5개, vs s3 / s4)

## 1. 실험 개요

- **s4의 문제**: 귀여움은 늘었지만 여전히 "완성된 캐릭터/게임 스티커"처럼 보였다.
  - 케이크 하나에 크림 굴곡, 딸기 광택, 얼굴, 여러 색면이 다 들어가는 등 너무 많이 그렸다.
  - `collectible game icon`, `chubby`, `adorable proportions`, `subtle shading`이 모델을 완성도 높은 모바일 게임 asset 쪽으로 보낸다고 판단했다.
- **s5 목표**: "귀여운 게임 일러스트"가 아니라 **"파스텔 색면과 얇은 선으로 만든 작은 손그림 심볼 세트"**를 만든다.
  - 얇고 일정한 어두운 외곽선
  - 파스텔 단색 면
  - 음영/광택/그라데이션/입체감 없음
  - 형태는 2~4개의 단순 도형
  - 얼굴은 꼭 필요할 때만
- **변경**: `FIXED_STYLE_SPEC`만 통째로 교체했다. `promptVersion: "icon-v0.6.1-s5"`
  - 제안에서는 "이번 s4"라고 하셨지만, 기존 s4 결과를 덮어쓰지 않으려고 s5로 분리했다.
- **고정 조건 (s2~s4와 동일)**
  - 입력 5개 (커밋 `0da0088` 샘플)
  - `x/flux2-klein:4b-fp8`, seed 42, 1024×1024, steps 4, guidance 1.0
  - `buildIconPrompt()` 한글 그대로, 후처리 동일
  - `icon_subject` 없음
- **로그**: `generation-run-v0.6.1-s5-sample5.log`. 파일 21개 모두 NFC.

## 2. Style Spec (s5)

```text
small cute hand-drawn doodle icon, simple flat pastel icon, consistent icon set style,
very simple rounded shapes, simplify the subject into a few clear basic shapes,
minimal internal details, simple recognizable silhouette, cute but not character-like unless necessary,
thin consistent dark outline, soft rounded line caps, soft rounded corners,
flat pastel color fills, use only 2 or 3 soft colors, soft warm pastel palette,
completely flat illustration, no shading, no gradients, no highlights, no shadows, no 3D depth,
no realistic texture,
single isolated subject, simple compact composition, plain white background,
no text, no logo, no complex details, no glossy game asset style, no sticker rendering,
designed as a tiny UI icon, clear and recognizable at 64x64 pixels
```

s4에서 빠진 것: `cute rounded collectible game icon`, `soft chubby silhouette`, `simple and adorable proportions`, `thick rounded outline`, `flat or very subtle shading`

## 3. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.png" width="140" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.png" width="140" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.png" width="140" alt="수영 icon-v0.6.1-s3"> |
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.png" width="140" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.png" width="140" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.png" width="140" alt="수영 icon-v0.6.1-s4"> |
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.png" width="140" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.png" width="140" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.png" width="140" alt="수영 icon-v0.6.1-s5"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s3 | <img src="generated-icons/icon-v0.6.1-s3/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/02-책.64.png" width="64" alt="책 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s3"> | <img src="generated-icons/icon-v0.6.1-s3/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s3"> |
| icon-v0.6.1-s4 | <img src="generated-icons/icon-v0.6.1-s4/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/02-책.64.png" width="64" alt="책 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s4"> | <img src="generated-icons/icon-v0.6.1-s4/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s4"> |
| icon-v0.6.1-s5 | <img src="generated-icons/icon-v0.6.1-s5/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/02-책.64.png" width="64" alt="책 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s5"> | <img src="generated-icons/icon-v0.6.1-s5/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s5"> |

## 4. 관찰

| 아이템 | s5 결과 | 목표("작은 손그림 심볼") 대비 |
|---|---|---|
| 딸기 케이크 | **케이크 몸체 + 크림 한 덩어리 + 딸기, 3개 도형으로 줄었다.** 파스텔 피치/흰색/분홍 | ✅ 구성은 목표대로다. ⚠️ 몸체에 점눈과 볼터치가 남았다(`not character-like` 위반). 딸기에 작은 하이라이트 1개(`no highlights` 위반) |
| 책 | 파스텔 분홍 표지의 펼쳐진 책, 크림색 페이지 | ✅ s4의 회색 책보다 색 단서가 살아났다(sat 0.06 → 0.16). 펼친 책 구조 설명은 아직 조금 많다 |
| 강아지 | 파스텔 분홍베이지 앉은 강아지, 점눈 + 코 | ✅ 동물이라 얼굴이 필요한 경우다. s4보다 색이 연하고 단순하다. 여전히 전신 "캐릭터"라서 목표("귀 2개 + 얼굴 원 + 눈/코")보다는 많이 그렸다 |
| 노을 | **얼굴 달린 분홍 구름 + 아래 크림색 구름** | ❌ 여전히 노을이 아니다. 분홍 구름 안에 그라데이션도 남았다(`no gradients` 위반) |
| 수영 | 둥근 머리/팔 + 파스텔 하늘색 물 + 물결 표시 몇 개 | ✅ 목표("단순한 사람 머리/팔 + 물결 몇 개")에 가장 가깝다 |

- **방향은 목표 쪽으로 확실히 움직였다.** s4보다 색이 연하고 균일하다. 외곽선은 더 얇아졌고, 모두 같은 회보라색이다. 그래서 "스티커" 느낌이 줄고 가벼운 손그림 심볼 쪽으로 왔다.
- **"얼굴 금지"는 완전히 먹히지 않는다.** `cute but not character-like unless necessary`를 넣었지만 케이크와 노을에 얼굴이 남았다. `cute`나 `doodle`이 얼굴을 계속 끌어오는 것으로 보인다.
- **"no gradients / no highlights"도 일부 위반됐다.** 노을의 분홍 그라데이션, 딸기 하이라이트가 남았다.
- **노을은 v0.6.0부터 s5까지 6번 모두 "해와 지평선"이 나오지 않았다.** Style Spec으로는 풀리지 않는 정체성 문제다. `icon_subject` 실험(Content Prompt 변경)의 1순위 근거다.
- 64px에서는 색이 연해서 s4보다 대비가 약하다. 실루엣은 외곽선 덕분에 남는다.

## 5. 자동 지표

| 지표 | s3 | s4 | s5 | 비고 |
|---|---|---|---|---|
| Success Rate | 100% | 100% | 100% | |
| Latency p50 / p95 | 76.8s / 82.9s | 69.9s / 74.1s | 72.6s / 76.1s | 같은 범위 |
| Peak Memory p50 / p95 / max | 10.8GB | 10.8GB | 10.8 / 10.8 / 10.8GB | |
| Raw / 512 / 64 평균 | 376.8 / 114.0 / 3.7KB | 369.5 / 116.2 / 4.1KB | 391.2 / 121.2 / 4.0KB | |
| Mean Saturation | (0.531, 선 색 왜곡) | 0.267 | **0.189** | 가장 연한 파스텔 |
| Saturation p90 | (0.863) | 0.419 | 0.283 | |
| High Saturation Pixel Ratio | (0.521) | 0.030 | **0** | 5개 모두 0. 쨍한 색 없음 |
| Top-3 Color Coverage | 0.686 | 0.627 | **0.795** | 지금까지 최고. 색 수가 실제로 줄었다 |
| Foreground Color Count | 12.8 | 12.6 | **7.0** | 지금까지 최저. "2~3 soft colors" 지시가 반영됐다 |
| Foreground Area Ratio* | (0.041, 선만 전경) | 0.203 | 0.165 | s4보다 작게 그렸다. 후처리 crop 과제는 그대로 |
| Center Offset | 0.026 | 0.041 | 0.034 | |
| Background Purity | 0.998 | 0.985 | 0.992 | 강아지 0.965 (연한 베이지 면이 배경 판정 구간에 걸림) |

- 자동 지표가 육안 판단과 맞는다. 색 수와 채도가 크게 줄고(Top-3 0.80, 색 bin 7개, 고채도 0) 팔레트가 단순해졌다.
- Foreground Area는 s4보다 줄었다. "small icon / tiny UI icon"이라는 표현이 피사체를 작게 그리게 했을 수 있다.

## 6. 판단

- **s5가 "파스텔 색면 + 얇은 선의 작은 심볼 세트" 목표에 지금까지 가장 가깝다.** 특히 팔레트 통일(색 수, 채도)이 가장 잘 됐다.
- Style Spec 안에서 남은 것:
  1. 비생물 얼굴(케이크, 노을)
  2. 남은 그라데이션과 하이라이트
  - 지시가 이미 들어가 있는데도 위반됐으니, 문구를 더 세게 쓰거나(`no faces on food or objects`) `cute`를 빼는 실험 정도가 남았다.
- Style Spec 밖의 과제:
  - **노을/딸기 정체성**: `icon_subject` 실험. Style이 어느 정도 정해졌으니 이제 분리해서 돌릴 시점이다.
  - **피사체 크기**: 후처리 crop
  - **100개 확장**: category별 분포 확인

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s4 | | | | | |
| 딸기 케이크 | s5 | | | | | |
| 책 | s4 | | | | | |
| 책 | s5 | | | | | |
| 강아지 | s4 | | | | | |
| 강아지 | s5 | | | | | |
| 노을 | s4 | | | | | |
| 노을 | s5 | | | | | |
| 수영 | s4 | | | | | |
| 수영 | s5 | | | | | |
