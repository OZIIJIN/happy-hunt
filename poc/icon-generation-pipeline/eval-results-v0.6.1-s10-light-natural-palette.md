# Icon Generation v0.6.1-s10 — 대상에 맞는 밝은 자연색 팔레트 (샘플 5개, vs s9)

## 1. 실험 개요

- **s9의 문제**: 선(두꺼운 검은 손그림)은 참조와 같아졌지만 색이 틀렸다.
  1. 참조 면 색은 명도 0.82~0.94로 밝은데, "muted earthy"가 어둡고 탁한 색(명도 0.56~0.75)을 끌어왔다.
  2. 고정 5색 목록을 대상과 상관없이 배정해서 케이크 크림이 세이지 그린이 됐다.
- **변경**: `FIXED_STYLE_SPEC`에서 팔레트 줄 하나만 두 줄로 바꿨다. 나머지는 s9와 같다. `promptVersion: "icon-v0.6.1-s10"`

```diff
- "muted earthy palette: beige, tan, sage green, dusty teal, butter yellow",
+ "soft light natural colors that match the real object",
+ "bright and gently muted, like butter yellow, caramel, light mint and peach beige",
```

- **고정 조건 (s9와 동일)**
  - 참조 이미지 없음(`USE_REFERENCE_IMAGES = false`)
  - Content Prompt, 한국어 입력 `items-sample5.json`
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.1-s10-sample5.log`

목표 그림체(참조 이미지, 입력하지 않음):

| 하트 | 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|---|
| <img src="references/01-heart-512.png" width="100" alt="하트"> | <img src="references/02-bread-512.png" width="100" alt="빵"> | <img src="references/03-plant-512.png" width="100" alt="화분"> | <img src="references/04-cup-512.png" width="100" alt="컵"> | <img src="references/05-bear-512.png" width="100" alt="곰"> |

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s9 | <img src="generated-icons/icon-v0.6.1-s9/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/02-책.png" width="130" alt="책 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/04-노을.png" width="130" alt="노을 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/05-수영.png" width="130" alt="수영 icon-v0.6.1-s9"> |
| icon-v0.6.1-s10 | <img src="generated-icons/icon-v0.6.1-s10/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/02-책.png" width="130" alt="책 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/04-노을.png" width="130" alt="노을 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/05-수영.png" width="130" alt="수영 icon-v0.6.1-s10"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s9 | <img src="generated-icons/icon-v0.6.1-s9/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/02-책.64.png" width="64" alt="책 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s9"> | <img src="generated-icons/icon-v0.6.1-s9/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s9"> |
| icon-v0.6.1-s10 | <img src="generated-icons/icon-v0.6.1-s10/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/02-책.64.png" width="64" alt="책 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s10"> | <img src="generated-icons/icon-v0.6.1-s10/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s10"> |

## 3. 색 측정 (배경·외곽선 제외, 칠해진 면의 대표색)

| 아이템 | s9 | s10 |
|---|---|---|
| 딸기 케이크 | `#809090` 회청색 · 채도 0.11 · 명도 0.56 | `#f0e0b0` 크림 · 채도 0.27 · 명도 **0.94** |
| 책 | `#c0b090` · 0.25 · 0.75 | `#e0d0b0` · 0.21 · **0.88** |
| 강아지 | `#c0b090` · 0.25 · 0.75 | `#e0d0a0` 피치 베이지 · 0.29 · **0.88** |
| 노을 | `#b0b0a0` 회색빛 · 0.09 · 0.69 | `#e0b090` 캐러멜 · 0.36 · **0.88** |
| 수영 | `#80a090` 어두운 세이지 · 0.20 · 0.63 | `#d0e0d0` 연민트 · 0.07 · **0.88** |
| **참조 범위** | | 채도 0.23~0.54 · 명도 **0.82~0.94** |

- **5개 모두 명도가 0.88~0.94로 올라가 참조 범위(0.82~0.94)에 들어왔다.** 채도도 대부분 참조 범위 근처다(수영의 연민트 물 0.07만 낮다).
- 팔레트 문제는 의도대로 해결됐다.

## 4. 관찰

| 아이템 | s10 결과 |
|---|---|
| 딸기 케이크 | 캐러멜 시트 + 크림색 + 빨간 열매. 전체 톤이 참조 빵과 비슷해졌다. ⚠️ 크림은 여전히 **연민트**다. 예시 색 "light mint"가 그대로 쓰인 것으로 보인다. 딸기는 여전히 체리 모양 |
| 책 | ✅ 버터 옐로 표지의 닫힌 책. **표지 얼굴이 사라졌다**(점 하나만 남음). 참조 컵/빵과 같은 그림체 |
| 강아지 | ✅ 피치 베이지 강아지 머리 + 점눈 + 코. 참조 곰과 같은 톤과 선으로, 5개 중 가장 참조에 가깝다 |
| 노을 | ❌ 캐러멜/크림 2색 둥근 덩어리 + 점눈. **번(빵)처럼 보인다** (10번째 실패) |
| 수영 | ❌ **머리가 사라지고** 팔 두 개 + 연민트 물만 남았다. s9보다 대상을 알아보기 어려워졌다 |

- **그림체(선 + 색 톤)는 지금까지 중 참조에 가장 가깝다.** 특히 강아지와 책은 참조 세트에 넣어도 어색하지 않은 수준이다.
- **예시 색이 그대로 쓰인다.** 케이크 크림과 수영 물이 "light mint"다. 예시 색을 아예 빼거나, 색 이름 대신 톤만 묘사하는 방식(`light, warm, gently muted`)을 검토할 만하다.
- 형태 문제(노을, 딸기, 이번에는 수영 머리)는 Style Spec 밖의 과제로 남아 있다. Content Prompt / `icon_subject` 실험 대상이다.

## 5. 자동 지표

| 지표 | s7-mflux | s9 | **s10** |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 53.8~56.7s | 56.0~57.6s | 54.8~57.6s |
| Peak Memory | 12.1~12.2GB | 12.1~12.2GB | 12.1~12.2GB |
| Mean Saturation | 0.220 | 0.177 | 0.227 |
| High Saturation Pixel Ratio | 0 | 0.027 | 0.019 |
| Top-3 Color Coverage | 0.809 | 0.702 | **0.827** |
| Foreground Color Count | 5.8 | 7.2 | 6.2 |
| Foreground Area Ratio* | 0.130 | 0.168 | 0.167 |
| Center Offset | 0.023 | 0.017 | 0.021 |
| Background Purity | 0.991 | 0.998 | 0.998 |

- 색 단순도(Top-3 0.70 → 0.83)가 회복됐다. 5색을 고루 쓰던 s9보다 대상당 색이 줄었다.
- 비용은 참조 없는 다른 버전과 같다(약 56초, 12.2GB).

## 6. 판단

- **s10이 참조 그림체 재현에서 지금까지 가장 좋다.** 두꺼운 검은 선과 밝고 부드러운 자연색이 모두 참조 범위에 들어왔고, 참조 이미지 없이 달성했다.
- 다음 후보:
  - **(s11) 예시 색 제거**: 크림이나 물이 연민트로 고정되는 문제를 확인하려면 색 이름 예시를 빼고 톤만 남긴다.
  - **형태 과제 분리**: 노을, 딸기, 수영 머리는 Style Spec으로 풀리지 않는다. `icon_subject`(대표 실루엣 한 문장) 실험이 필요하다.
  - **100개 확장**: 그림체가 어느 정도 잡혔으니 category별 분포를 볼 시점이다. 비용이 참조 없는 수준이라 100개 약 1시간 반이다.

## 7. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s9 | | | | | |
| 딸기 케이크 | s10 | | | | | |
| 책 | s9 | | | | | |
| 책 | s10 | | | | | |
| 강아지 | s9 | | | | | |
| 강아지 | s10 | | | | | |
| 노을 | s9 | | | | | |
| 노을 | s10 | | | | | |
| 수영 | s9 | | | | | |
| 수영 | s10 | | | | | |
