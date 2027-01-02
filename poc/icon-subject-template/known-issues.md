# icon_subject — v0.7.0-s11 동결(ACTIVITY · NATURE · PLACE 재개)과 Known Issues

> 결정: 2026-11-16. icon_subject 프롬프트 개선은 **v0.7.0-s11에서 동결**하고, 다음은 v0.7.1 아이콘 Style Spec으로 넘어간다
> ([`style-spec-v0.7.1.md`](../icon-generation-pipeline/style-spec-v0.7.1.md)).
> 근거 실험: [`eval-results-template-v0.7.0-s11.md`](generated-templates/template-v0.7.0-s11/eval-results-template-v0.7.0-s11.md),
> [`eval-results-template-v0.7.0-s11-image-40.md`](generated-templates/template-v0.7.0-s11/eval-results-template-v0.7.0-s11-image-40.md)

> 재개: 2026-12-30, **ACTIVITY · NATURE 블록만** (개발자 결정, #19). 근거: [`eval-results-v0.7.2-19a-lora-cause.md`](eval-results-v0.7.2-19a-lora-cause.md) —
> LoRA(E8 1차 550) 40장에서 실패 11개 중 8개가 사전 분류상 문구 의심, ACTIVITY 4 / 7 · NATURE 4 / 12 실패. 다른 카테고리 블록은 아래 동결 상태를 유지한다. 블록 개정: #22 (v0.7.0-s12) — **폐기, s11 유지** (규칙 문장 추가로 개선 2 / 회귀 4,
> [`eval-results-template-v0.7.0-s12.md`](generated-templates/template-v0.7.0-s12/eval-results-template-v0.7.0-s12.md)).

> 범위 확대: 2026-12-30, **PLACE 블록도 재개** (개발자 결정, #23 — 바다 포함). 다음은 규칙 문장 추가 대신 출력 필드를
> `name_en` + `motif_name` + `visual_structure`로 나눈다 (s13, Oracle 실험 v0.7.2-22b 뒤). FOOD / OBJECT / ANIMAL 블록은 동결 유지.

> 2026-12-31: **s13b 채택, 새 baseline `v0.7.0-s13b`** (개발자 결정, #25) — LoRA 550 그림에서 해결 4 / 회귀 3
> ([`eval-results-template-v0.7.0-s13b.md`](generated-templates/template-v0.7.0-s13b/eval-results-template-v0.7.0-s13b.md)). 아래 "동결 상태"는 s11 기준 기록이다.
> FOOD / OBJECT / ANIMAL 출력은 s11과 같다. 다음은 s13b에서 출발한 s13c.

> 2027-01-01: **s13c-ab 채택, 새 baseline `v0.7.0-s13c-ab`** (개발자 결정) — NATURE `motif_name` 제거 + ACTIVITY 대상 선택 기준, 해결 5 / 회귀 3
> ([`eval-results-template-v0.7.0-s13c.md`](generated-templates/template-v0.7.0-s13c/eval-results-template-v0.7.0-s13c.md)). `visual_structure` 선택형(c / d)은 보류. PLACE 대상 선택 기준은 별도 실험.
> 다음: #26 (S14 Semantic Fidelity) — s13c-ab 동결, icon_subject 프롬프트 규칙 추가 중단, 단계별 책임을 나눠 검증한다.

> 2027-01-02: **아이콘 생성 실험 전체 일시 중단** (개발자 결정). 재개할 때는 [`paused-2027-01-resume-guide.md`](../icon-generation-quality/paused-2027-01-resume-guide.md)부터 읽는다.

## 동결 상태

- baseline: `v0.7.0-s11` (`poc/ai-evaluation/configs/icon-subject-v0.7.0-s11.json`)
  - FOOD / OBJECT는 split(`name_en` + `visual_structure` 코드 조립), 나머지는 motif 한 문장, 카테고리별 RULE / RETURN 블록 분리
- 40장 전체 이미지 평가: ✅ 21 (52.5%) / ⚠️ 13 (32.5%) / ❌ 6 (15%)

## 왜 멈추나

1. **40개는 정답셋이 아니라 탐색용 평가셋이다.** 개별 항목(고드름, 보름달, 수영 등)을 맞추려고 계속 고치면 40개에 과적합된다.
   s3~s10 동안 한 항목을 고치면 다른 항목이 흔들렸고, s11의 카테고리별 분리로 겨우 줄였다.
2. **icon_subject 단계에서 알고 싶은 것은 이미 확인했다.** ❌ 6개는 원인이 둘로 갈린다.
   - icon_subject 자체 문제: 보름달, 고드름, 은하수
   - 문구는 그럴듯한데 FLUX가 못 그린 문제: 크림 파스타, 바다, 군고구마

   → icon_subject를 고쳐도 이미지 실패가 모두 해결되지는 않는다.
3. **제품 관점의 더 큰 병목은 스타일이다.** 지금 아이콘은 "무엇인지 알아볼 수 있는가"는 대체로 되지만, 얇은 선 · 연한 색 · 작은 실루엣이라
   "보상으로 받았을 때 모으고 싶은가"에서는 존재감이 약하다. 40개 전체의 인상을 바꾸는 Style Spec이 개별 문구 개선보다 영향이 크다.

## Known Issues

- NATURE 일부에서 motif 선택 실패: 보름달 / 고드름 / 은하수
- ACTIVITY는 단일 사물만으로 활동 의미가 약한 경우가 있다 (7개 중 5개 애매: 요가, 자전거 타기, 그림 그리기, 스키 등)
- 올바른 `icon_subject`여도 FLUX가 형태를 잘못 그리는 경우가 있다 (크림 파스타, 바다, 군고구마)
  - 바다(`Wave`)는 Z-Image + LoRA 조건에서 문구만 바꾸자 파도로 읽혔다 (seed 42, E8-2 6.4) — 문구 쪽 원인일 수 있다 (2026-12-30)
- 텍스트 judge는 의미 오류는 잡지만 그림 실패 / 애매함은 충분히 잡지 못한다 (❌ 6 중 3, ⚠️ 13 중 12를 통과시킴)
- 일부 아이템 사이에 시각적 충돌 가능성이 있다: 카페 ↔ 커피, 노을 ↔ 일출 등
- 지금 40개는 gold dataset이 아니므로 개별 케이스 최적화는 보류한다
- 최종 평가는 실제 이미지 canary가 필요하다 (텍스트 지표만으로 채택하지 않는다)

## 재개 조건

> 실제 사용자 데이터나 더 큰 평가셋에서 같은 실패 패턴이 반복되거나, 이미지 실패 중 icon_subject 원인이 의미 있는 비율을 차지할 때 다시 개선한다.

재개하면 s11 구조(카테고리별 블록)를 그대로 쓰고, 해당 카테고리 블록만 고친다.
