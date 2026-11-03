
# Icon Generation Pipeline — POC 설계안 (Happy-Hunt v0.6.0)

Happy-Hunt의 **최종 아이템을 실제 수집 가능한 아이콘으로 변환하는 파이프라인**의 초기 구조를 정리한다.

이번 작업은 **Happy-Hunt 전체 앱 버전 기준 `v0.6.0`**에 해당한다. `v0.5.2`에서 아이템 추출 파이프라인을 검증했고, `v0.6.0`에서는 그 결과로 나온 최종 아이템을 수집용 아이콘으로 변환하는 첫 번째 이미지 생성 POC를 진행한다.

현재 `v0.5.2`에서 아이템 추출 파이프라인은 다음까지 완료된 상태다.

```text
행복 메모
→ Stage 1 후보 추출
→ Stage 2 category 분류
→ Stage 2.5 ACTIVITY collectibility 판정
→ Final Selector v0.5.2
→ Stage 3 enrichment
→ 최종 아이템
```

`v0.6.0`에서는 이 뒤에 Icon Generation Pipeline을 연결한다.

```text
Happy-Hunt v0.5.2
아이템 추출 완료
        ↓
Happy-Hunt v0.6.0
Icon Generation Pipeline POC
        ↓
수집용 Icon Asset
```

Icon Generation Pipeline은 이 최종 아이템을 입력으로 받아:

> **같은 서비스의 수집 아이템처럼 일관된 스타일을 가지며, 작은 크기에서도 무엇인지 알아볼 수 있는 아이콘을 생성하고 재사용 가능한 asset으로 저장하는 것**

을 목표로 한다.

현재 단계는 구현 완료 문서가 아니라 **Happy-Hunt v0.6.0의 Icon Generation POC를 시작하기 위한 설계안**이다.

---

## 1. POC 목표

v0.6.0 POC에서 검증하려는 질문은 다음과 같다.

1. 로컬 이미지 생성 모델만으로 Happy-Hunt에 사용할 수 있는 수준의 아이콘을 만들 수 있는가?
2. 서로 다른 아이템을 생성해도 하나의 게임/서비스에 속한 것처럼 스타일을 유지할 수 있는가?
3. 64~96px 정도의 실제 UI 크기에서도 아이템을 알아볼 수 있는가?
4. 같은 아이템을 매번 다시 생성하지 않고 재사용할 수 있는가?
5. 일반 아이템과 특징이 강한 아이템을 같은 방식으로 처리해도 되는가?
6. 이미지 생성 latency와 로컬 메모리 사용량이 MVP에서 감당 가능한 수준인가?

v0.6.0 POC에서는 **최고 품질의 이미지 생성 모델을 만드는 것**이 목표가 아니다.

우선 다음을 검증한다.

> **최종 아이템 → 일관된 수집용 아이콘**

이라는 제품 흐름이 로컬 모델로 성립하는가.

---

## 2. 현재 입력 데이터

Icon Generation Pipeline은 아이템 추출 파이프라인의 Stage 3 결과를 입력으로 받는다.

예시:

```json
{
  "name": "딸기 케이크",
  "evidence": "딸기가 올라간 케이크를 먹었다",
  "category": "FOOD",
  "visual_description": "생크림 케이크 위에 붉은 딸기가 올라가 있다",
  "uniqueness": "SPECIFIC"
}
```

현재 사용 가능한 필드:

- `name`
- `evidence`
- `category`
- `visual_description`
- `uniqueness`

`uniqueness`:

- `GENERIC`
- `SPECIFIC`
- `DISTINCTIVE`

### 중요한 전제

Stage 3의 `visual_description`은 **이미지 프롬프트의 참고 정보**로 사용하되, 그대로 신뢰하지 않는다.

Stage 3는 텍스트 모델이 생성한 정보이므로 원문에 없는 시각적 특징이 추가될 가능성이 있다.

따라서 초기 Icon Prompt Builder는 다음 우선순위를 가진다.

```text
1. name
2. evidence
3. category
4. visual_description
```

`visual_description`은 보조 정보이며, 아이템의 정체성을 바꾸는 정보는 사용하지 않는다.

---

## 3. 초기 전체 흐름

```mermaid
flowchart TD
    A["최종 Item<br/>{name, category, evidence,<br/>visual_description, uniqueness}"]

    B["Icon Resolver<br/>아이템 정규화 / canonical key 결정"]
    C{"기존 Icon Asset이 있는가?"}

    D["기존 Icon 재사용"]

    E["Icon Prompt Builder<br/>Content Prompt + Fixed Style Spec"]
    F["Local Image Model<br/>Text-to-Image"]
    G["Raw Generated Image"]

    H["Post Processing<br/>Crop / Resize / Background / Format"]
    I["Quality Validation"]
    J{"사용 가능한가?"}

    K["Icon Asset 저장<br/>canonical key + metadata"]
    L["Happy-Hunt Collection에 지급"]

    M["실패 기록 / 재생성 후보"]

    A --> B --> C
    C -- "있음" --> D --> L
    C -- "없음" --> E --> F --> G --> H --> I --> J
    J -- "통과" --> K --> L
    J -- "실패" --> M
```

v0.6.0 초기 실험에서는 전체 구조를 위와 같이 잡되, 모든 단계를 한 번에 자동화하지 않는다.

우선:

```text
Item
→ Prompt Builder
→ Local Image Generation
→ Post Processing
→ 수동 Quality Evaluation
```

을 먼저 검증한다.

`Canonical Item / Cache`는 이미지 품질이 확인된 뒤 연결한다.

---

## 4. 각 단계의 책임

### 4.1 Icon Resolver

**목적:** 서로 같은 의미의 아이템을 가능한 한 같은 아이콘 asset으로 연결한다.

예:

```text
딸기 케이크
딸기케이크
생크림 딸기 케이크
```

이들을 무조건 서로 다른 이미지로 생성하면:

- 생성 비용/시간 증가
- 동일 아이템의 시각적 일관성 저하
- 보관함에서 같은 아이템이 여러 종류로 보이는 문제

가 생긴다.

따라서 향후 다음 구조를 고려한다.

```text
item name
→ normalize
→ canonical key
→ asset lookup
```

예:

```text
"딸기 케이크"
→ strawberry_cake
→ icons/strawberry_cake.png
```

단, v0.6.0 초기 실험에서는 canonicalization 규칙을 정교하게 만들지 않는다.

먼저 **같은 입력은 같은 canonical key를 사용한다** 정도로 시작한다.

---

### 4.2 Cache / Asset Reuse

이미 생성된 아이콘이 있으면 이미지 모델을 다시 호출하지 않는다.

```mermaid
flowchart LR
    A["Canonical Key"] --> B{"Asset 존재?"}
    B -- "YES" --> C["기존 Asset 반환"]
    B -- "NO" --> D["이미지 생성"]
    D --> E["Asset 저장"]
    E --> C
```

이 구조의 목적:

- 생성 latency 감소
- 로컬 GPU/메모리 사용 감소
- 동일 아이템 스타일 유지
- 중복 이미지 생성 방지

향후 확인할 운영 지표:

- Cache Hit Rate
- 신규 생성 비율
- 동일 canonical item 중복 생성 수

---

## 5. Icon Prompt Builder

이미지 모델에 단순히:

```text
딸기 케이크 그려줘
```

라고 전달하지 않는다.

아이콘 프롬프트는 크게 두 부분으로 분리한다.

### 5.1 Content Prompt

**무엇을 그릴지** 정의한다.

예:

```text
A strawberry shortcake with whipped cream and fresh strawberries on top.
```

입력 정보:

- `name`
- `category`
- `evidence`
- 필요 시 `visual_description`

### 5.2 Style Spec

**어떻게 그릴지** 정의한다.

초기에는 모든 아이템에 동일한 Style Spec을 사용한다.

예시 초안:

```text
2D collectible game icon,
single centered subject,
simple rounded silhouette,
clean shape,
minimal small details,
soft simple shading,
consistent lighting,
no text,
no logo,
plain or transparent background,
designed to remain recognizable at 64x64 pixels
```

초기 POC의 핵심은 **Content Prompt는 아이템마다 바뀌지만 Style Spec은 고정**하는 것이다.

```mermaid
flowchart LR
    A["Item Content"] --> C["Final Image Prompt"]
    B["Fixed Style Spec"] --> C
    C --> D["Image Model"]
```

---

## 6. Style Consistency 전략

Happy-Hunt에서는 한 장의 품질보다 **전체 컬렉션의 일관성**이 중요하다.

실패 예:

```text
딸기 케이크 → 3D 렌더
책          → 수채화
강아지      → 픽셀아트
노을        → 실사
```

목표:

```text
딸기 케이크 ┐
책          │
강아지      ├─ 같은 게임의 아이콘처럼 보임
노을        │
텐트        ┘
```

초기에는 다음 순서로 검증한다.

### Phase 1 — Fixed Prompt

```text
동일 Style Spec
+ 아이템별 Content Prompt
```

가장 단순한 baseline이다.

### Phase 2 — Reference Image

Phase 1만으로 스타일 편차가 크다면 기준 아이콘을 reference로 사용한다.

```text
기준 Happy-Hunt Icon 3~5개
+
새 아이템 설명
→ 동일 스타일 생성
```

### Phase 3 — LoRA / Fine-tuning

Reference Image만으로도 일관성이 부족한 경우에만 검토한다.

```text
Base Image Model
+
Happy-Hunt Style LoRA
→ Style-specialized Image Model
```

**처음부터 LoRA를 학습하지 않는다.**

검증 순서:

```text
Fixed Prompt
→ 부족
Reference Image
→ 부족
LoRA
```

---

## 7. 초기 이미지 모델 선택

### 요구 조건

이번 POC의 이미지 모델은 다음 조건을 우선한다.

1. 로컬 실행 가능
2. API 비용 없이 self-host 가능
3. 상업적 이용이 가능한 라이선스
4. 현재 로컬 개발 환경에서 실행 가능한 크기
5. Text-to-Image 품질이 충분함
6. 이후 reference image / style control 확장이 가능하면 우선

### 초기 Baseline 후보

현재 첫 baseline 후보는:

```text
FLUX.2 [klein] 4B
```

으로 잡는다.

선택 이유:

- 비교적 작은 4B 이미지 모델
- 로컬 실행 가능
- 상업 이용 가능한 라이선스 계열 후보
- Happy-Hunt POC에서 요구하는 Text-to-Image 실험에 적합
- 향후 reference 기반 생성 실험으로 확장 가능

단, **실제 서비스 도입 전에는 사용한 정확한 모델 checkpoint와 라이선스를 다시 확인한다.**

### 비교 후보

필요하면 다음 모델을 challenger로 추가한다.

```text
Z-Image-Turbo
```

하지만 초기 실험부터 여러 모델을 동시에 비교하지 않는다.

먼저 한 모델로 파이프라인의 평가 기준과 baseline을 만든 뒤 필요할 때 비교한다.

---

## 8. 생성 파라미터

v0.6.0 초기 실험에서는 모델 성능 비교가 가능하도록 inference 설정을 고정한다.

관리 대상:

- model
- seed
- width / height
- inference steps
- guidance
- quantization
- prompt version

예:

```json
{
  "model": "flux2-klein-4b",
  "seed": 42,
  "width": 1024,
  "height": 1024,
  "prompt_version": "icon-v0.6.0"
}
```

### Seed

이미지 생성은 같은 프롬프트라도 랜덤성 때문에 다른 결과가 나올 수 있다.

POC에서는 가능한 한 seed를 고정해서:

> 프롬프트를 바꿨기 때문에 결과가 달라졌는지, 랜덤 생성 때문에 달라졌는지

구분할 수 있게 한다.

### Steps / Guidance

초기에는 해당 모델의 권장값을 사용한다.

이 단계에서 파라미터 튜닝을 먼저 하지 않는다.

우선순위:

```text
모델 기본 설정
→ Prompt / Style 검증
→ 필요 시 generation parameter 조정
```

---

## 9. 생성 이미지 규격

초기 목표 asset:

```text
Format: PNG 또는 WebP
Generation Size: 1024 x 1024
Final Asset Size: 512 x 512
UI Validation Size: 64 x 64 / 96 x 96
Aspect Ratio: 1:1
```

아이콘은 작은 UI에서 사용되므로 원본 해상도에서만 평가하지 않는다.

반드시:

```text
1024px 생성 결과
→ 512px asset
→ 64px preview
```

까지 확인한다.

---

## 10. Background / Alpha 처리

최종 아이콘은 UI 위에 배치하기 쉬워야 한다.

이상적인 형태:

```text
PNG
RGBA
투명 배경
```

하지만 이미지 모델이 항상 깨끗한 alpha channel을 생성한다고 가정하지 않는다.

따라서 초기에는 두 경로를 비교할 수 있다.

### A. 모델에서 직접 투명 배경 생성

가능한 경우:

```text
Image Model
→ Transparent Image
```

### B. 후처리에서 배경 제거

```text
Image Model
→ 단순 배경 이미지
→ Background Removal
→ RGBA PNG
```

v0.6.0 초기 실험에서는 **투명 배경 자체보다 아이콘 품질과 스타일 일관성을 우선 검증**한다.

---

## 11. Post Processing

Image Model의 raw output을 그대로 저장하지 않는다.

초기 후처리 후보:

1. 중앙 정렬
2. 빈 여백 정리
3. 정사각형 crop
4. 512x512 resize
5. 필요 시 background removal
6. PNG/WebP 변환
7. 64x64 preview 생성

```mermaid
flowchart LR
    A["Raw Image"] --> B["Crop"]
    B --> C["Center / Padding"]
    C --> D["Background 처리"]
    D --> E["512x512 Resize"]
    E --> F["Final Asset"]
    F --> G["64x64 Preview"]
```

---

## 12. Quality Validation

이미지 품질은 일반적인 “예쁜 그림인가?”가 아니라 **Happy-Hunt 수집 아이콘으로 적합한가**를 평가한다.

초기 평가 지표는 다음 5개로 고정한다.

| 지표 | 질문 |
|---|---|
| Recognizability | 아이콘만 보고 어떤 아이템인지 알 수 있는가? |
| Prompt Fidelity | 요청한 아이템과 핵심 특징이 반영됐는가? |
| Style Consistency | 다른 아이콘과 같은 서비스의 아이콘처럼 보이는가? |
| Small-size Legibility | 64x64에서도 형태를 알아볼 수 있는가? |
| Collectibility | 실제로 보관함에서 수집하고 싶은 느낌인가? |

각 항목을 0~2 또는 1~5 scale로 평가한다.

### 운영 측정값

품질과 별도로 다음도 기록한다.

- Generation Latency
- Peak Memory
- Failure Rate
- Retry Count
- Cache Hit Rate
- 생성 이미지 파일 크기

---

## 13. 초기 평가 데이터셋

v0.6.0 첫 평가셋은 **30~50개 정도의 아이템**으로 시작한다.

카테고리와 시각적 난이도를 섞는다.

예:

### FOOD

- 딸기 케이크
- 라떼
- 소금빵
- 된장찌개

### OBJECT

- 책
- 목도리
- 필름카메라
- 턴테이블

### NATURE

- 노을
- 별
- 첫눈
- 벚꽃잎

### ANIMAL

- 강아지
- 고양이
- 수달

### PLACE

- 아쿠아리움
- 미술관
- 캠핑장

### ACTIVITY

- 등산
- 수영
- 뜨개질
- 독서

특히 ACTIVITY는 그대로 아이콘화하기 어려운 경우가 있으므로 별도 관찰한다.

---

## 14. ACTIVITY → Visual Representation

현재 아이템 추출 파이프라인에서는:

```text
요가 → 요가매트
도예 → 머그컵
뜨개질 → 목도리
```

같은 대표 오브젝트 매핑을 하지 않는다.

이 책임은 Icon Generation Pipeline에서 다룬다.

초기에는 다음 세 종류를 구분한다.

### A. 그대로 표현 가능한 활동

```text
수영
등산
러닝
```

사람의 동작이나 장면 자체를 아이콘화할 수 있다.

### B. 대표 오브젝트가 더 자연스러운 활동

```text
뜨개질 → 실 / 목도리
도예 → 머그컵 / 그릇
피아노 연주 → 피아노
```

### C. 대표 오브젝트가 불명확한 활동

```text
여행
독서
게임
```

이 경우 어떤 visual representation을 사용할지 별도 정책이 필요하다.

v0.6.0 초기 실험에서는 **자동 매핑 로직을 바로 구현하지 않고**, 어떤 활동이 실제 이미지 생성에서 문제가 되는지 먼저 관찰한다.

이후 필요하면:

```text
activity_visual_mapping
```

같은 별도 큐레이션 테이블을 둘 수 있다.

예:

```json
{
  "activity": "뜨개질",
  "representation": "knitting yarn and partially finished scarf"
}
```

---

## 15. Uniqueness 활용 가설

현재 Stage 3의 `uniqueness`를 아이콘 생성 정책에 활용할 수 있다.

초기 가설:

### GENERIC

```text
커피
책
강아지
```

→ 기존 canonical asset을 적극 재사용한다.

### SPECIFIC

```text
딸기 케이크
노란 우산
필름카메라
```

→ canonical asset이 있으면 재사용하되 필요하면 variation을 생성한다.

### DISTINCTIVE

사용자 메모의 특징이 아이템 정체성에 중요한 경우.

→ `visual_description`을 더 적극적으로 반영한 신규 생성 후보.

단, 이 정책은 아직 검증되지 않은 가설이다.

POC에서는 `uniqueness`가 실제 생성 품질이나 사용자 경험에 도움이 되는지 확인한다.

---

## 16. 초기 Asset Metadata

생성한 이미지에는 이미지 파일만 저장하지 않고 생성 조건도 함께 남긴다.

예:

```json
{
  "canonical_key": "strawberry_cake",
  "item_name": "딸기 케이크",
  "category": "FOOD",
  "model": "flux2-klein-4b",
  "prompt_version": "icon-v0.6.0",
  "prompt": "...",
  "seed": 42,
  "width": 1024,
  "height": 1024,
  "asset_path": "icons/strawberry_cake.png",
  "created_at": "..."
}
```

이 정보를 남겨야:

- 어떤 prompt로 만들어졌는지 추적
- 모델 변경 전후 비교
- 동일 아이콘 재현
- 나쁜 이미지의 원인 분석

이 가능하다.

---

## 17. v0.6.0 구현 범위

### v0.6.0에서 구현

```text
Final Item 입력
→ Prompt Builder
→ Local Image Model
→ Raw Image 저장
→ 기본 후처리
→ 수동 품질 평가
```

### v0.6.0 이후

```text
Canonical Item
→ Cache / Asset Reuse
→ Reference Image
→ 자동 Quality Check
→ Activity Visual Mapping
→ LoRA
```

처음부터 모든 기능을 넣지 않는다.

---

## 18. 버전 운영 원칙

이 문서의 버전은 Icon Generation Pipeline만의 독립 버전이 아니라 **Happy-Hunt 전체 앱 버전**을 의미한다.

```text
v0.5.x
→ Item Extraction Pipeline 검증 및 Final Selector 개선

v0.6.0
→ Icon Generation Pipeline 최초 baseline

v0.6.1+
→ v0.6.0 결과에 따라 Style Prompt, Reference Image, Cache 등 후속 개선
```

따라서 내부 실험명을 별도의 `v0.1`, `v0.2`처럼 관리하지 않는다.  
이미지 생성 관련 설정과 metadata도 앱 버전과 연결할 수 있도록 `icon-v0.6.0`과 같이 기록한다.

---

## 19. 실험 순서

### Experiment 1 — v0.6.0 Text-to-Image Baseline

목적:

> 고정 Style Prompt만으로 어느 정도 일관된 아이콘이 나오는가?

조건:

- 모델 고정
- seed 고정
- generation parameters 고정
- 30~50개 아이템
- reference image 없음
- LoRA 없음

결과:

- 기본 품질 baseline 확보

---

### Experiment 2 — Style Prompt 개선

Experiment 1 결과에서:

- 스타일 불일치
- 디테일 과다
- 작은 크기 인식 실패

가 발생하면 Style Spec만 수정한다.

Content Prompt와 모델은 유지한다.

---

### Experiment 3 — Reference Image

Fixed Prompt만으로 스타일 일관성이 부족할 때만 진행한다.

```text
기준 아이콘 3~5개
+
동일 Content Prompt
```

를 사용해서 Style Consistency 개선 여부를 측정한다.

---

### Experiment 4 — Cache / Canonical Item

이미지 품질이 충분하다고 판단한 뒤:

```text
item
→ canonical key
→ asset cache
```

를 연결한다.

---

### Experiment 5 — Activity Representation

ACTIVITY 중 실제 생성 결과가 좋지 않은 항목을 모아:

```text
activity name
→ representative visual
```

정책이 필요한지 판단한다.

---

## 20. POC 종료 조건

Happy-Hunt v0.6.0 Icon Generation POC는 다음 질문에 답할 수 있으면 종료한다.

1. 로컬 모델로 수집 아이콘 품질을 확보할 수 있는가?
2. 고정 Style Prompt만으로 충분한가, reference image가 필요한가?
3. 작은 UI에서도 아이템을 알아볼 수 있는가?
4. ACTIVITY는 별도 visual mapping이 필요한가?
5. 동일 아이템 재사용을 위한 canonical/cache 구조가 필요한가?
6. MVP에서 허용할 수 있는 latency / memory인가?

이후 결과를 바탕으로 MVP 구현 단계로 넘어간다.

---

## 21. 현재 예상 전체 시스템

```mermaid
flowchart LR
    A["행복 메모"]
    B["Item Extraction Pipeline<br/>v0.5.2"]
    C["Final Item"]
    D["Icon Resolver"]
    E{"Cached Asset?"}
    F["Icon Prompt Builder"]
    G["Local Image Model"]
    H["Post Processing"]
    I["Icon Asset Store"]
    J["아이템 지급"]
    K["보관함"]
    L["펫 / 회고 / 집계"]

    A --> B --> C --> D --> E
    E -- "YES" --> I
    E -- "NO" --> F --> G --> H --> I
    I --> J --> K --> L
```

---

## 22. 현재 결정된 것 / 아직 결정하지 않은 것

### 현재 결정된 것

- 아이템 추출과 이미지 생성의 책임을 분리한다.
- Icon Generation은 Final Item 이후에 수행한다.
- 로컬 이미지 생성 모델을 사용한다.
- 상업적 이용 가능한 모델을 우선한다.
- v0.6.0에서는 LoRA를 사용하지 않는다.
- 고정 Style Prompt를 baseline으로 시작한다.
- 작은 크기의 recognizability를 반드시 평가한다.
- 같은 아이템은 장기적으로 asset cache를 통해 재사용한다.
- ACTIVITY → 대표 오브젝트 변환 책임은 추출 파이프라인에 넣지 않는다.

### 아직 결정하지 않은 것

- 최종 Style Spec
- 정확한 이미지 생성 checkpoint / quantization
- Reference Image 사용 여부
- Background Removal 방식
- Canonicalization 규칙
- GENERIC / SPECIFIC / DISTINCTIVE별 생성 정책
- ACTIVITY visual mapping 필요 여부
- 자동 이미지 품질 검증 방식
- 최종 저장소 구조
- MVP에서 허용할 생성 latency

---

## 23. 다음 작업

가장 먼저 할 작업은 **Happy-Hunt v0.6.0의 Experiment 1 baseline 생성기**를 만드는 것이다.

최소 구현:

```text
items.json
    ↓
Icon Prompt Builder
    ↓
Local Image Model
    ↓
generated-icons/
    ├── strawberry-cake.png
    ├── book.png
    ├── dog.png
    └── ...
```

그리고 결과를 동일한 30~50개 테스트셋으로 평가한다.

첫 실험에서는 파이프라인을 복잡하게 만들지 않고:

> **고정된 Style Prompt + 로컬 이미지 모델만으로 Happy-Hunt용 아이콘 스타일이 성립하는지**

를 먼저 확인한다.