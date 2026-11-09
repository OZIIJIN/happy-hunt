# Icon Generation v0.6.3 — icon_subject 도입 (샘플 5개, vs s11-en / s12)

## 1. 실험 개요

- **배경 (기획 변경)**: 아이템은 펫 공간이 아니라 **도감**으로 보여준다.
  - 도감은 일상에서 발견한 행복을 아이템으로 수집하고, 아이템에 연결된 추억을 돌아보는 공간이다.
  - 핵심 가치: 수집 / **축적(같은 아이템에 서로 다른 행복의 순간이 쌓임)** / 회고
  - 그래서 아이콘은 특정 메모의 장면이 아니라 **아이템 자체의 대표 형태**여야 한다. 같은 "책" 아이콘에 여러 메모가 쌓이기 때문이다.
- **가설**: s12에서 확인한 대로 Content Prompt에는 "형태 정보"는 필요하고 "메모 속 외형 디테일"은 필요 없다. 대표 형태만 담은 짧은 영어 구(`icon_subject`)를 주면 형태와 그림체를 둘 다 얻는다.
- **변경 (s12 대비 한 가지)**: Content Prompt의 name 자리를 `icon_subject`로 교체. `promptVersion: "icon-v0.6.3"`

```text
s11-en  Subject: "Book" (an object). + evidence + visual_description
s12     Subject: "Book" (an object).
v0.6.3  Subject: a closed hardcover book seen from the front (an object).
```

- **`icon_subject`** (수동 작성, `items-sample5.en.json`)
  - 아이템 추출 결과가 아니라 아이콘 파이프라인의 입력이다 (AGENTS.md: 활동 → 대표 오브젝트 매핑은 추출 단계에 넣지 않는다).
  - evidence / visual_description은 프롬프트에서 빼고 metadata에만 남긴다.
  - name도 프롬프트에 넣지 않는다 (Sunset → 붉은 하늘처럼 이름이 장면을 끌고 오는 것을 막기 위해).

| 아이템 | icon_subject |
|---|---|
| Strawberry cake | a slice of cake with white cream and one strawberry on top |
| Book | a closed hardcover book seen from the front |
| Puppy | a puppy's face with two floppy ears |
| Sunset | a half sun sinking behind a straight horizon line |
| Swimming | a swim ring floating on a few small water waves |

- **고정 조건 (s12와 동일)**
  - s11 Style Spec (`no text` / `no logo` 누락, 동물 점눈 규칙 포함 — 이번엔 일부러 건드리지 않음)
  - category 힌트 유지, 영어 입력, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.3.log`

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.png" width="130" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.1-s11-en"> |
| icon-v0.6.1-s12 | <img src="generated-icons/icon-v0.6.1-s12/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/02-Book.png" width="130" alt="02-Book icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.1-s12"> |
| icon-v0.6.3 | <img src="generated-icons/icon-v0.6.3/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/02-Book.png" width="130" alt="02-Book icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s11-en | <img src="generated-icons/icon-v0.6.1-s11-en/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s11-en"> | <img src="generated-icons/icon-v0.6.1-s11-en/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s11-en"> |
| icon-v0.6.1-s12 | <img src="generated-icons/icon-v0.6.1-s12/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/02-Book.64.png" width="64" alt="02-Book icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.1-s12"> | <img src="generated-icons/icon-v0.6.1-s12/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.1-s12"> |
| icon-v0.6.3 | <img src="generated-icons/icon-v0.6.3/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3"> | <img src="generated-icons/icon-v0.6.3/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3"> |

## 3. 관찰

| 아이템 | s11-en | s12 | v0.6.3 |
|---|---|---|---|
| 딸기 케이크 | 홀케이크 + 딸기 6개 | ❌ 점눈 복숭아 덩어리 | ✅ **조각 케이크 + 딸기 1개.** 크림/시트 층이 보이고 64px에서도 바로 읽힌다 |
| 책 | 펼친 책 | ❌ "Book" 글자 박스 | ✅ **닫힌 하드커버 정면, 글자 없음.** 다만 표지가 회녹색이라 탁하다 |
| 강아지 | 털 윤곽 + 점눈 + 코 | ⚠️ 귀 + 점눈 덩어리 | ✅ **늘어진 귀 + 점눈 + 코 + 입.** 털 윤곽 없이 단순해졌다 |
| 노을 | 빨강 그라데이션 돔 | ❌ 회색 원 + 점눈 | ⚠️ **처음으로 "지평선 뒤 반쪽 해" 형태가 나왔다.** 그러나 해에 **점눈**이 생겼고 색이 베이지라 노을로 안 읽힌다 |
| 수영 | 머리 + 팔 + 물결 | ❌ 물고기 덩어리 + 점눈 | ✅ **튜브 + 물결.** 수영 활동이 한 개의 오브젝트가 됐다. 다만 튜브가 회색이다 |

- **가설은 맞았다. 5개 모두 의도한 형태가 나왔다.** s12의 덩어리 붕괴가 사라졌고, s11-en의 과한 디테일(딸기 6개, 펼친 책, 털 윤곽)도 사라졌다.
  - 형태 정보만 주면 Style Spec의 단순화 규칙(1~3 shapes, few internal lines)이 덩어리가 아니라 "단순한 대상"으로 작동한다.
  - 노을은 12번 넘게 시도해서 처음으로 대표 형태가 잡혔다.
  - 수영처럼 형태가 없는 활동도 `icon_subject`에서 오브젝트로 바꾸면 도감 아이템처럼 보인다.
- 책에 글자가 안 생긴 건 `closed hardcover book seen from the front`가 형태를 구체적으로 정해서로 보인다. `no text`는 여전히 Style Spec에 없으므로 다른 아이템에서는 다시 생길 수 있다.

**남은 문제 (둘 다 Style Spec 쪽)**

1. **동물 점눈 규칙이 여전히 번진다** — 노을의 해에 점눈. 둥근 형태(해, 원)가 나오면 `animals drawn as a simple round head with two tiny dot eyes`가 붙는다.
2. **색이 회색 쪽으로 탁하다** — 책(sat 0.05), 튜브(0.09), 해(베이지). Mean Saturation 0.118로 s12(0.119)와 같고 s11-en(0.242)의 절반이다.
   - s11-en은 visual_description에 "Red", "blue pool" 같은 색 단서가 있었다. `icon_subject`는 케이크 크림(white)과 딸기 말고는 색 단서가 없어서, `muted` / `gently muted`가 회색으로 끌고 갔다.

## 4. 자동 지표

| 지표 | s11-en | s12 | v0.6.3 |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 55.5~58.2s | 54.6~57.0s | 53.0~55.7s |
| Peak Memory | 12.2~12.3GB | 12.2GB | 12.1~12.2GB |
| Mean Saturation | 0.242 | 0.119 | 0.118 |
| Top-3 Color Coverage | 0.766 | 0.912 | 0.840 |
| Foreground Color Count | 7.0 | 3.8 | 4.8 |
| Foreground Area Ratio* | 0.169 | 0.149 | 0.195 |
| Center Offset | 0.028 | 0.023 | 0.018 |
| Background Purity | 0.991 | 0.999 | 0.999 |

- 색 수/커버리지는 s11-en과 s12 사이다 — 디테일은 줄었지만 덩어리처럼 단색 하나로 무너지지는 않았다.
- 채도 지표가 "탁함" 문제를 그대로 보여준다. 다만 s12와 채도가 같아도 결과는 전혀 다르므로, 여전히 이 지표만으로 알아보기 쉬움을 판단할 수는 없다.

## 5. 판단

- **v0.6.3을 새 기준점으로 삼는다.** 형태는 5/5 모두 의도대로 나왔고, 도감 아이콘(특정 메모가 아닌 아이템의 대표 형태)이라는 방향과도 맞는다.
- 다음은 Style Spec만 고친다 (Content Prompt는 v0.6.3 그대로):
  1. 동물 점눈 규칙을 ANIMAL에만 적용하거나 제거 + `no faces on objects`류 대체 (※ 부정 표현은 오히려 유도할 수 있어 주의)
  2. `no text`, `no logo` 복구
  3. 탁한 색: `muted` 표현 완화 또는 `clear natural colors` 등으로 교체 — 단, 한 번에 하나씩
- 이후 과제
  - `icon_subject`를 어디서 만들지: 아이콘 파이프라인의 LLM 단계(gemma3) 자동 생성 vs 큐레이션 매핑 테이블
  - 100개(`items.en.json`)에 `icon_subject`를 붙여 category별로 무너지는 곳 확인
