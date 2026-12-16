# 행복 메모 → 아이콘 전체 파이프라인 (POC 현황)

> 기준일: 2026-12-15

메모에서 아이템을 뽑아 도감 아이콘을 만들기까지의 전체 흐름을 한 문서로 정리한다.
단계별 상세는 아래 문서에 있고, 이 문서는 그 위에서 "지금 어디까지 왔고 무엇이 비어 있는지"를 본다.

- 아이템 추출 상세: [`item-extraction-pipeline/item-extraction-pipeline.md`](item-extraction-pipeline/item-extraction-pipeline.md) (v0.5.2 기준)
- 아이콘 생성 초기 설계안: [`icon-generation-pipeline/icon-generation-pipeline-v0.6.0.md`](icon-generation-pipeline/icon-generation-pipeline-v0.6.0.md) (v0.6.0 기준, 이후 바뀐 내용은 이 문서가 우선)
- Style Spec 실험 개요 / known issue: [`icon-generation-pipeline/style-spec-v0.7.1.md`](icon-generation-pipeline/style-spec-v0.7.1.md)
- 실험 도구: [`ai-evaluation/README.md`](ai-evaluation/README.md)

## 1. 전체 흐름

```mermaid
flowchart TD
    MEMO["행복 메모 저장"] -.->|"(계획) 비동기 이벤트"| EXT

    subgraph S1["① 아이템 추출 — v0.5.2 (gemma3:4b)"]
        EXT["1단계 후보 추출 → 2단계 분류 →<br/>2.5단계 ACTIVITY 수집 가치 →<br/>Final Selector → 3단계 구체화"]
    end
    EXT -->|"name(한국어), category,<br/>evidence, visual_description, uniqueness"| NORM

    NORM["② 아이템 정규화 (종류 + 변형)<br/>도감 등록: 신규 / 변형 / 재발견"]:::todo
    NORM -->|"새 변형일 때만"| SUBJ

    subgraph S2["③ icon_subject 생성 — v0.7.0-s11 동결 (gemma3:4b)"]
        SUBJ["입력: name + category만<br/>출력: name_en + icon_subject (영어 짧은 구)<br/>ACTIVITY / PLACE는 대표 오브젝트 하나"]
    end
    SUBJ --> COLOR["④ 색 판단 (Stage 2)<br/>고유색 없는 대상의 기본색 / 변형 색"]:::todo
    COLOR --> PROMPT

    subgraph S3["⑤ 이미지 생성 — baseline v0.7.2-a-zimage-40"]
        PROMPT["프롬프트 조립 (코드)<br/>Subject: &lt;icon_subject&gt; (&lt;카테고리 힌트&gt;).<br/>Style: &lt;공통 Style Spec v0.7.2-a&gt;."]
        PROMPT --> GEN["Z-Image Turbo q8 (mflux)<br/>9 steps, seed 42, 1024²"]
        GEN --> POST["리사이즈: 512px asset + 64px preview"]
    end
    POST --> CHECK["⑥ 결과 검증<br/>(이미지 judge / 자동 재생성)"]:::todo
    CHECK --> DEX["⑦ 도감 반영 / 회고 집계"]:::todo

    classDef todo fill:#f1f3f4,stroke:#80868b,stroke-dasharray:4 3,color:#5f6368;
```

- 실선 상자: POC에서 동작하는 단계. 점선(회색): 계획만 있고 구현되지 않은 단계.
- 지금 POC는 단계마다 따로 실행하는 동기 스크립트다. 단계 사이 연결(이벤트, 저장소)은 없다.

## 2. 단계별 현재 상태

| 단계 | 상태 | 모델 / 방식 | 입력 → 출력 | 위치 |
|---|---|---|---|---|
| ① 아이템 추출 | POC 동작 (v0.5.2) | gemma3:4b-it-q8_0 (Ollama), temperature 0, JSON Schema + Zod, 최대 4회 재시도 | 메모 원문 → `{name, evidence, category, visual_description, uniqueness}[]` | `item-extraction-pipeline/extract-items.ts` |
| ② 아이템 정규화 | **미구현** (설계만) | — | 추출 이름 → 종류 + 변형(색), 발견 유형 | AGENTS.md "아이템 종류 + 변형" |
| ③ icon_subject 생성 | POC 동작, **v0.7.0-s11에서 동결** | gemma3:4b, `output_structure: split`(FOOD / OBJECT) | `name + category` → `name_en`, `icon_subject` | 프롬프트 `ai-evaluation/prompts/icon-subject/v0.7.0-s11.txt`, 코드 `icon-subject-template/generate-templates.ts` |
| ④ 색 판단 (Stage 2) | **미구현** | — | icon_subject → 기본색 / 변형 색 | v0.7.0-s2에서 분리, 이후 계속 보류 |
| ⑤ 이미지 생성 | POC 동작 (실험 baseline) | Z-Image Turbo q8 (mflux), 9 steps, seed 42, 참조 이미지 없음 | `Subject + Style` → 1024px → 512 / 64px | `icon-generation-pipeline/generate-icons.ts`의 `renderIcon`, Style Spec `ai-evaluation/prompts/icon-style/v0.7.2-a.txt` |
| ⑥ 결과 검증 | **미구현** (계획 문서만) | — | 이미지 → 알아볼 수 있는지 / 스타일 일치 | `ai-evaluation/image-judge-plan.md` |
| ⑦ 도감 반영 / 회고 | **미구현** | — | — | — |

### 실험 baseline과 코드 기본값의 차이

실험 도구(ai-evaluation)는 config로 단계별 버전을 바꿔 끼운다. **파이프라인 코드의 기본값은 아직 옛 버전**이다 — 채택이 정해진 프롬프트만 기본값으로 옮긴다는 규칙에 따라 아직 옮기지 않았다.

| 단계 | 실험 baseline (지금 쓰는 것) | 코드 기본값 |
|---|---|---|
| ③ icon_subject | v0.7.0-s11 (`prompts/icon-subject/v0.7.0-s11.txt`) | `generate-templates.ts` `promptVersion: template-v0.7.0-s2` |
| ⑤ 이미지 모델 | Z-Image Turbo q8, 9 steps | `generate-icons.ts` `CONFIG`: FLUX.2 klein 4B, 4 steps |
| ⑤ Style Spec | v0.7.2-a (`prompts/icon-style/v0.7.2-a.txt`) | `FIXED_STYLE_SPEC` = v0.6.3-s1 |

## 3. 이미지 생성 단계 상세

### 프롬프트 구조

```
Subject: <icon_subject> (<카테고리 힌트>).

Style: <Style Spec 줄들을 ", "로 이은 것>.
```

- 카테고리 힌트: FOOD → a food item, PLACE → a place, OBJECT → an object, NATURE → a nature element, ANIMAL → an animal, ACTIVITY → an activity
- name(이름)은 넣지 않는다. 이름이 장면을 끌고 오기 때문이다 (Sunset → 붉은 하늘).
- 메모에서 온 필드(evidence, visual_description)도 넣지 않는다. 아이콘은 특정 메모가 아니라 아이템 자체의 대표 형태이고, 변형마다 한 번 만들어 재사용한다.

### 공통 Style Spec 원칙 (v0.7.2~)

- 아이템은 메모에서 동적으로 결정되므로 **아이템별 프롬프트(icon_subject)는 고치지 않고 공통 Style Spec만으로** 일관성을 확보한다.
- Style Spec에 특정 사물 이름이나 색 이름 목록을 넣지 않는다 (v0.7.1-r: 색 이름 팔레트가 넓은 면을 팔레트 색으로 채워 형태가 무너졌다).
- 이전 실험에서 문제를 일으킨 단어는 다시 넣지 않는다: `muted`(초록 쏠림), `earthy`(베이지 쏠림), `cute` / `cozy` / `collectible`(캐릭터), `sticker`(흰 스티커 테두리).

### 캐시

- `ai-evaluation/results/_canary-cache/<hash>.{png,64.png,raw.png}` — 같은 프롬프트 + seed + 생성 조건이면 같은 이미지이므로 다시 그리지 않는다.
- seed를 고정하면 mflux 출력은 결정적이다 (v0.6.3-s4에서 FLUX.2 klein 4B로 확인).

### 시간 / 자원

- Z-Image Turbo q8: 장당 약 3분 (MacBook Apple Silicon 24GB). FLUX.2 klein 4B: 장당 약 1분.

## 4. 현재 baseline 결과 요약 (v0.7.2-a-zimage-40)

상세: [`icon-generation-pipeline/eval-results-v0.7.2-a-zimage.md`](icon-generation-pipeline/eval-results-v0.7.2-a-zimage.md)

- 좋아진 것 (v0.7.1-m 대비): 초록 쏠림 대폭 감소, 별똥별(노란 별) / 낚시(낚싯대만) / 영화관 형태
- 남은 문제
  - 형태가 레퍼런스보다 정교하고 "정답형 아이콘"처럼 그려진다 (v0.7.2-b 형태 단순화 시험: 효과 작고 일부가 기호 / 글자로 그려짐, 대신 초승달 / 무지개 초록 해결 — [결과](icon-generation-pipeline/eval-results-v0.7.2-b-zimage.md))
  - 외곽선 — Style Spec 문구로 줄일 수 없었다 (known issue)
  - 명암 / 하이라이트, 채도 0.52 (레퍼런스 0.36)
  - 초록: 초승달, 무지개, 첫눈(청록)
  - 색 섞임: 고유색 없는 사물(우산, 운동화, 스키 부츠, 책, 수영 테두리) — 아이템별 색 정보(④ Stage 2) 없이는 풀기 어려울 가능성이 크다
  - 의미 해석: 보름달 → 초승달 형태 문구, 고드름 → 얼음 결정, 요가 → 사람 (③ icon_subject 동결 상태의 known issue)
- 후처리(채도 / 명도 일괄 조정)는 시험만 하고 참고로 둔다.

## 5. 아직 이 파이프라인에 없는 것

AGENTS.md "시스템 파이프라인 (계획)"과 "기술적 챌린지"에 해당하는 부분이다.

- 메모 저장과 추출의 비동기 분리 (Kafka 등), 재시도 + DLQ, 멱등성, Circuit Breaker
- NestJS 정식 모듈 (`src/`는 스캐폴드만 있다)
- ② 아이템 정규화 (종류 + 변형), 도감 등록 / 발견 유형
- ④ 색 판단 (Stage 2) — v0.7.0-s1에서 gemma3에게 기본색을 정하게 했다가 틀려서(책 → 색 없음, 노을 → yellow) 분리했다
- ⑥ 생성 결과 검증 (이미지 judge, 실패 시 seed 바꿔 재생성)
- 자주 나오는 아이템의 고정 세트(사람이 고른 아이콘)와 실시간 생성의 혼합
- 모델 라이선스 확인: Z-Image Turbo(알리바바 Tongyi)의 상업 이용 조건을 출시 전에 확인해야 한다. FLUX.2 klein 4B는 Apache 2.0.
