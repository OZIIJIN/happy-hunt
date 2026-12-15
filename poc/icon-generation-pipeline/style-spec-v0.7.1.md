# v0.7.1 Style Spec — 개요

> 시작: 2026-11-24. 상태: **개요 / 계획** (아직 실행하지 않음).
> 버전: v0.7.x = icon_subject 기반 아이콘 파이프라인. v0.7.0 = icon_subject 템플릿(s11에서 동결), **v0.7.1 = 그 위의 Style Spec**.
> 버전별 결과는 `eval-results-v0.7.1-sN-*.md`로 남긴다.

## 1. 왜 여기서 icon_subject를 멈추고 Style Spec으로 넘어가나

**v0.7.0-s11 = icon_subject POC 1차 baseline 확정.** 대충 하다 만 게 아니라, 현재 POC 목적에 충분한 수준에서 **의도적으로 멈춘 것**이다.

1. **40개는 정답셋이 아니라 탐색용 평가셋이다.** 고드름, 보름달, 수영 하나하나를 맞추려고 프롬프트를 계속 고치면 40개에 과적합된다.
   s3~s10 동안 한 항목을 고치면 다른 항목이 흔들렸고, s11의 카테고리별 프롬프트 분리로 겨우 줄였다.
2. **icon_subject 단계에서 알고 싶었던 것은 이미 확인했다.** s11 40장 전체 이미지 평가:

   ```text
   ✅ 괜찮음 21 = 52.5%
   ⚠️ 애매   13 = 32.5%
   ❌ 문제    6 = 15%
   ```

   ❌ 6개는 원인이 두 종류로 갈린다.

   ```text
   icon_subject 자체 문제                    보름달 / 고드름 / 은하수
   icon_subject는 그럴듯하지만 FLUX 결과 문제  크림 파스타 / 바다 / 군고구마
   ```

   → **icon_subject 프롬프트를 고친다고 모든 이미지 실패가 해결되지 않는다는 것이 확인됐다.**
3. **제품 관점의 더 큰 병목은 스타일이다.** 지금 아이콘은 "무엇인지 알아볼 수 있는가"는 대체로 되지만, 얇은 선 · 연한 색 · 작은 실루엣이라
   기능적인 UI 아이콘에 가깝고 **보상 아이템으로서 존재감이 약하다.**

   ```text
   icon_subject   고드름 하나를 crystal → icicle로 더 정확하게 만들기
   Style Spec     40개 전체를 더 둥글고 통통하고 또렷하고 수집하고 싶은 모습으로 만들기
   ```

   후자가 지금 제품 검증에 훨씬 영향이 크다. 여기서 icon_subject를 더 고치기 시작하면 "최종 이미지가 매력적인가"라는 원래 목적보다
   icon_subject benchmark 점수 올리기가 목적이 될 위험이 있다.

순서: **s11 freeze → known issues 기록 → Style Spec 개선 (v0.7.1) → 실제 도감 화면에서 여러 아이콘이 쌓였을 때의 매력 검증**

## 2. Known Issues (v0.7.0-s11에서 넘어온 것)

v0.7.1은 이 상태의 icon_subject를 입력으로 고정하고 시작한다. 상세와 근거: [`poc/icon-subject-template/known-issues.md`](../icon-subject-template/known-issues.md)

- NATURE 일부에서 motif 선택 실패: 보름달 / 고드름 / 은하수
- ACTIVITY는 단일 사물만으로 활동 의미가 약한 경우가 있다
- 올바른 `icon_subject`여도 FLUX가 형태를 잘못 그리는 경우가 있다 (크림 파스타 / 바다 / 군고구마)
- 텍스트 judge는 의미(semantic) 오류는 잡지만 그림 실패(rendering failure) / 애매함은 충분히 잡지 못한다
- 일부 아이템 사이에 시각적 충돌 가능성이 있다: 카페 ↔ 커피, 노을 ↔ 일출 등
- 현재 40개는 gold dataset이 아니므로 개별 케이스 최적화는 보류한다
- 최종 평가는 실제 이미지 canary가 필요하다

**재개 조건**

> 실제 사용자 데이터나 더 큰 평가셋에서 같은 실패 패턴이 반복되거나, 이미지 실패 중 icon_subject 원인이 의미 있는 비율을 차지할 때 다시 개선한다.

v0.7.1에서 주의할 점: Style Spec 결과를 볼 때 위 항목(보름달 / 고드름 / 은하수의 문구 문제 등)은 **스타일 실패로 세지 않는다** — 원인이 icon_subject에 있다.
반대로 크림 파스타 / 바다 / 군고구마처럼 FLUX 쪽 실패는 Style Spec으로 좋아지거나 나빠질 수 있으니 따로 본다.

**v0.7.1에서 생긴 Known Issue**

- **크레용 스타일의 외곽선이 균일하다** (해결하지 않고 둔다, 2026-11-26).
  레퍼런스처럼 색 면만으로 경계가 생기는 손그림을 원했지만, 외곽선을 지시하지 않아도 갈색 / 검정 선이 생긴다.
  케이크 / 냄비 / 컵 / 달처럼 가장자리가 형태를 정하는 사물은 어떤 문구에서도 깔끔한 선이 남았다.
  시도: 색 면 경계 문구(g / h), 재료 단어 바꾸기(과슈 → 크레용, j), 들쭉날쭉한 크레용 선 지시(k, 선이 오히려 진해짐).
  → Style Spec 문구로는 줄일 수 없었다. 상세: [`eval-results-v0.7.1-g-m-zimage.md`](eval-results-v0.7.1-g-m-zimage.md)
- **형태에 통일감이 없다 — 레퍼런스 분위기가 나지 않는다** (기록: 2026-12-14, 아직 시도 전. 색 실험(n ~ p) 뒤에 다룬다).
  레퍼런스는 여러 아이템이 한 세트로 보이는데, 지금 결과는 아이템마다 그림체가 달라 보이고 약간 유치한 느낌이 난다.
  레퍼런스와 다른 점 (관찰):
  - 비례: 레퍼런스는 실제 비례에 가까운 단순한 형태(나무, 집, 사과)인데, 결과는 통통하게 부풀린 형태다.
  - 크기 / 여백: 레퍼런스는 칸 안에서 작고 여백이 많은데, 결과는 칸을 꽉 채운다.
  - 디테일: 레퍼런스는 색 면 하나둘에 디테일이 거의 없는데, 결과는 안쪽 선 / 무늬 / 하이라이트가 많다.
  - 외곽선: 레퍼런스는 선이 없는데, 결과는 굵은 선이 있어 스티커처럼 보인다 (위 외곽선 known issue와 겹친다).
  - 색: 레퍼런스는 한 사물에 1 ~ 2색, 채도가 낮은데, 결과는 색이 많고 밝다 (o에서 심해짐).
  원인 후보 (확인 전): Style Spec의 `Compact and slightly chubby proportions`, `naive hand-drawn feel`, `Slightly wobbly, imperfect naive shapes`.
  "naive"와 "chubby"가 "어린아이 그림 / 귀여운 클립아트"를 부르는지 확인이 필요하다.
  레퍼런스 쪽을 가리키는 영어 표현 후보 (확인 전): understated, simple, small.

## 3. 질문을 바꾼다

| | 이전 (v0.6.1 Style Spec) | 지금 (v0.7.1) |
|---|---|---|
| 질문 | 레퍼런스 스타일을 얼마나 비슷하게 따라가나? | **이 아이콘을 도감에서 받았을 때 수집 보상처럼 느껴지는가?** |
| 레퍼런스 | 목표 | 출발점 (선 굵기 / 대비는 레퍼런스보다 강해질 수 있다) |

**핵심 디자인 원칙**

> **"모든 사물에 눈을 붙이는 게 아니라 아이템 실루엣 자체가 귀여운 것."**
> 얼굴 없이 형태만으로 귀엽고 수집하고 싶은 아이콘이 되는가 — 모든 revision을 이 질문으로 판단한다.

## 4. 평가축

| # | 축 | 묻는 것 | 보는 방법 |
|---|---|---|---|
| 1 | Recognizable | 작은 크기에서도 무엇인지 알 수 있는가 | 64px 축소본 |
| 2 | **Collectible Appeal** (핵심) | 보상으로 받았을 때 귀엽고 모으고 싶은가 | 개발자 판단 |
| 3 | Visual Consistency | 서로 다른 아이템을 나열했을 때 한 세트처럼 보이는가 | 비교 그리드 (낱장이 아니라 모아서) |
| 4 | Silhouette Strength | 외곽 형태만 봐도 또렷한가 | 64px 축소본 |
| 5 | Simplicity | 작은 도감 아이콘에 불필요한 디테일이 없는가 | 512px |

판단은 개발자가 직접 한다 (이미지 judge는 아직 쓰지 않는다).

## 5. 실험 설정 (초안 — 계획 확정 전)

고정 (변수는 Style Spec 하나)

- 입력: v0.7.0-s11의 icon_subject 출력
- 모델 FLUX.2 [klein] 4B (mflux, 8bit), seed 42, 4 steps, guidance 1.0, 1024 → 512 / 64, 레퍼런스 이미지 없음
- 아이템: canary 12개 — 책, 강아지, 딸기 케이크, 노을, 수영, 카페, 꽃다발, 우산, 김치찌개, 별똥별, 보름달, 고드름
- 비교 기준: s11 canary 이미지 (지금 Style Spec = v0.6.3 계열)

방향: **손그림 강화** (픽셀 스타일은 이후 비교 후보)

후보 (결정: 2026-11-24 — 두 개를 순차로 돌린다. 이름은 `v0.7.1-a` / `v0.7.1-b`)

| 후보 | Style Spec 파일 | 내용 |
|---|---|---|
| 기준 | `poc/ai-evaluation/prompts/icon-style/v0.6.3-s1.txt` | 현재 `FIXED_STYLE_SPEC` (v0.7.0-s11 canary에 쓴 것) |
| v0.7.1-a | `poc/ai-evaluation/prompts/icon-style/v0.7.1-a.txt` | 손그림 강화 전체안 (아래 초안) |
| v0.7.1-b | `poc/ai-evaluation/prompts/icon-style/v0.7.1-b.txt` | 개발자 초안 |

실행: `npm run ai-eval -- --configs icon-style-v0.7.1-a,icon-style-v0.7.1-b --batch v0.7.1-a-b`
(suite `icon-style`: s11 icon_subject를 그대로 쓰고 Style Spec 파일로 canary 12개만 그린다. 순차 실행, gemma는 돌리지 않는다.)

v0.7.1-a Style Spec (현재 `FIXED_STYLE_SPEC` → 강화)

| 방향 | 현재 | 강화안 |
|---|---|---|
| 외곽선 | `thick black outline of even width`, `slightly wobbly hand-drawn line` | `bold black outline with soft rounded line ends` (검정 명시 유지 — v0.6.1-s4의 선 색 흔들림 방지) |
| 형태 | `drawn with 1 to 3 simple shapes` | `chubby rounded silhouette, soft rounded corners, slightly plump proportions` 추가. **`cute` / `adorable`은 쓰지 않는다** (v0.6.1-s4에서 사물에 얼굴이 생김) |
| 색 | `soft light natural colors`, `bright pastel tones` | `warm natural colors a little deeper than pastel, clearly distinct from the white background`. `clear`는 쓰지 않는다 (무지갯빛 그라데이션) |
| 크기 | `small subject centered with white margin` | `large subject filling most of the canvas with a small white margin` (지금 피사체 면적 약 20%) |
| 디테일 | `very few internal lines` | 유지 |
| 의인화 방지 | `food, objects and nature drawn as plain objects` | 유지 |

`slightly wobbly hand-drawn line`은 a에서 뺐다 (둥근 선 끝과 충돌).

결과 보기: `results/_batch/v0.7.1-a-b/summary.md` 비교 그리드(행 = s11 + a + b, 열 = 12개 아이템, 512px + 64px). 새 이미지 24장, 약 25~30분.

## 6. 남은 일

1. `v0.7.1-b.txt` 작성 (개발자) → a / b 문구 확정
2. ~~구현: Style Spec 파일화, style suite~~ → 완료 (`generate-icons.ts` `styleSpec` 인자 / `parseStyleSpec`, `suites/icon-style.ts`, `configs/icon-style-v0.7.1-a/b.json`)
3. 실행 → 그리드 → 개발자 판단 → `eval-results-v0.7.1-a-b.md`
4. **현재 baseline: `v0.7.2-a-zimage-40`** (결정: 2026-12-15) — 공통 Style Spec v0.7.2-a + Z-Image Turbo + icon_subject. 결과: [`eval-results-v0.7.2-a-zimage.md`](eval-results-v0.7.2-a-zimage.md). 이전 baseline: `v0.7.1-m-zimage` (2026-11-26).
   경과: a / b / c (klein 4B) → c 모델 비교 ([`eval-results-v0.7.1-c-models.md`](eval-results-v0.7.1-c-models.md))
   → d ([`eval-results-v0.7.1-d-zimage.md`](eval-results-v0.7.1-d-zimage.md))
   → 이름만 ([`eval-results-v0.7.1-d-zimage-name.md`](eval-results-v0.7.1-d-zimage-name.md)). 남은 문제: 고드름 / 수영, 고유색 없는 사물의 칙칙한 색
   → 스타일 비교 e / f ([`eval-results-v0.7.1-e-f-zimage.md`](eval-results-v0.7.1-e-f-zimage.md)) → f 40개 ([`eval-results-v0.7.1-f-zimage-40.md`](eval-results-v0.7.1-f-zimage-40.md))
   → 손맛 / 외곽선 / 색 g ~ m ([`eval-results-v0.7.1-g-m-zimage.md`](eval-results-v0.7.1-g-m-zimage.md)). 남은 문제: 고유색 없는 사물의 초록 쏠림 (일정한 외곽선은 known issue)
5. 이후: 실제 도감 화면(여러 아이콘이 쌓인 그리드)에서 매력 검증
