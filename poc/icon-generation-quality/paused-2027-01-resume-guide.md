# 아이콘 생성 실험 일시 중단 (2027-01-02) — 상태와 재개 가이드

> 결정: 2027-01-02, 개발자. 약 한 달(2026-12 ~ 2027-01-02) 동안 아이콘 생성 품질 실험(icon-subject 문구, icon-style Style Spec, E8 Style LoRA)을 이어 왔지만
> 뚜렷한 결론(채택할 파이프라인)이 나오지 않아 **아이콘 생성 실험 전체를 일시 중단**한다. 이 문서만 읽고 다시 시작할 수 있게 정리한다.
> 범위: `poc/icon-subject-template/`, `poc/icon-generation-pipeline/`, `poc/icon-generation-quality/`, `poc/ai-evaluation/`의 icon-subject · icon-style 실험. 아이템 추출(v0.5)은 해당 없음.

## 1. 멈춘 시점의 상태

| 구분 | 기준 | 비고 |
|---|---|---|
| icon-subject (문구) baseline | `v0.7.0-s13c-ab` (`poc/ai-evaluation/configs/icon-subject-v0.7.0-s13c-ab.json`) | gemma3:4b-it-q8_0, temp 0. FOOD / OBJECT / ANIMAL은 s11부터 동결 |
| LoRA 그림 기준 세트 | `v0.7.2-23d-s13c-ab-ck550-40` (40장) | s13c-ab 문구 + LoRA 1차 550 + `v0.7.2-e8-trig`. 개발자 판정 통과 **32 / 40** |
| icon-style baseline (LoRA 없음) | `v0.7.2-a-zimage-40` | 바뀌지 않음. LoRA는 아직 baseline이 아니다 |
| Style Spec 후보 | `prompts/icon-style/v0.7.2-26b-compact.txt` (S14-2 Compact) | 11줄 탐색에서 Full 3 → Compact 8 / 11. **40개 · 여러 seed 검증 전** |
| 파이프라인 코드 기본값 | 바꾸지 않음 | `generate-templates.ts`의 `motifStructureCategories`는 기본 없음 — config로만 켠다 |

남은 실패 8 (23d 기준): 책 ⚠️, 크림 파스타, 보름달 ⚠️(색), 별똥별 ⚠️(배경 문구), 요가, 그림 그리기, 스키, 바다.
이 중 크림 파스타 · 요가 · 바다는 S14-2 Compact에서 지금 문구로 통과했다 (11줄 탐색, seed 42).

## 2. 이번 한 달에 알게 된 것

| 결론 | 근거 |
|---|---|
| 자체 Style LoRA(E8 1차, 크레용 11장, rank 16, 550 step)로 스타일(크레용 질감 · 색면 · 단순화 · 일관성)은 크게 안정됐다. 2차 44장은 미채택 | `poc/icon-generation-quality/experiment-results-e8.md` |
| LoRA 적용 후 실패의 주원인은 icon_subject 문구였다 — 사람이 쓴 문구로 19a 실패 11개 중 7개 해결 | `poc/icon-subject-template/eval-results-v0.7.2-22b-oracle.md` |
| 문구 구조 개선으로 통과 29 → 30 → 32 / 40 (s11 → s13b → s13c-ab). 규칙 문장 추가(s12)는 실패 | `generated-templates/template-v0.7.0-s1{2,3b,3c}/eval-results-*.md` |
| `visual_structure`는 틀리면 해롭고(책, 보름달, 별똥별, 스키) 맞으면 필요하다(크림 파스타, 요가). "필요할 때만"을 LLM에 맡기면 빈 값 0개 → **형태 설명 선택 제공은 설계 가설**로만 채택 | `poc/icon-subject-template/eval-results-v0.7.2-26a-s14-1.md`, s13c 결과 md |
| LoRA 이전에 키운 긴 Style Spec의 단순화 지시가 필수 구조를 지울 수 있다 — Compact가 Full보다 나았고, 스타일 지시를 거의 다 뺀 Minimal은 나아지지 않았다 | `poc/icon-generation-pipeline/eval-results-v0.7.2-26b-s14-2.md` |
| gemma는 temp 0에서도 같은 프롬프트의 출력이 달라질 수 있다 (볼링) → 그림 실험에서는 생성된 문구를 고정한다 | s13c 결과 md "합본 재실행" |
| 판정은 한 축(✅/⚠️/❌)으로는 부족하다 — Semantic / Structural / Distinctiveness / Color / Style로 나눠 보자 | S14-1 결과 md 3장 |

## 3. 왜 멈추나

- 문구 · Style Spec · LoRA를 번갈아 고치며 통과 수는 조금씩 올랐지만(32 / 40), 한 번에 1~3개씩 해결과 회귀가 맞바뀌었고 seed 42 한 장씩이라 차이가 우연인지 가리기 어렵다.
- 남은 실패가 서로 다른 단계(번역, 모티프 선택, 형태 설명, Style Spec, LoRA, 색)에 흩어져 있어, 어느 하나를 고쳐도 결과가 뚜렷하게 바뀌지 않았다.

## 4. 재개할 때 할 일 (우선순위 — #26 체크리스트)

1. **Compact Style Spec 확대 검증** — s13c-ab 문구 40개 × seed 2~3개. 지금 통과 32개에서 회귀가 없는지가 핵심 (S14-2 후속)
2. **S14-6 LoRA scale** (1.0 / 0.6 / 0.0) — 그림 그리기(`Sketchbook`이 들어가면 사진처럼 나옴)처럼 문구 · Style Spec으로 안 되는 실패
3. **S14-3 번역 정확성** — 고드름 `Ice Crystal`, 초승달 `Half Moon`. 번역 전용 프롬프트 / 더 큰 모델, 새 NATURE 아이템 포함
4. **S14-4 모티프 식별력** — ACTIVITY · PLACE (스키, 요가, 카페 vs 커피 등 도감 안 구별)
5. **S14-5 Color Spec** — 색 판단을 이미지 모델에서 분리 (보름달, 고드름 Oracle)
6. 형태 설명 선택 제공의 "누가 판단하나" 설계 (규칙 / 별도 단계) — S14-1 가설

## 5. 재개 절차

1. 이 문서 → 닫힌 #26 (S14) · #14 (E8)를 다시 연다 (`gh issue reopen`) → 위 결과 md들을 읽는다.
2. 실험 절차는 skill `ai-eval-experiment`와 `poc/ai-evaluation/README.md`를 따른다 (plan → 확인 → 실행 → 결과 md).
3. 환경 확인:
   - **LoRA 파일은 저장소 밖에 있다**: `~/models/lora-train/e8-2a-11img/adapters/0000550_adapter.safetensors` (1차 550 — 지금 기준).
     같은 폴더에 학습 설정 · 데이터, `e8-2b-44img/`(2차), `e8-0-smoke/`. 학습 이미지 원본은 `poc/icon-generation-pipeline/references/v0.7.1-crayon/individual/`. 지우지 않는다.
   - 그림: `poc/icon-generation-pipeline/.venv`의 mflux (`mflux-generate-z-image-turbo --model z-image-turbo --quantize 8`, 9 steps, 768², seed 42). LoRA 적용 시 장당 약 2분.
     **LoRA 없이 원본 가중치 + `--quantize 8`은 장당 약 20분** (원인 미확인, E8 결과 md 4.3 · 5.1).
   - 문구: Ollama `gemma3:4b-it-q8_0`. judge는 runner가 `codex exec`로 (`--auto-judge`).
   - 24GB Mac에서 swap이 12~14GB까지 차는 일이 잦다 — 실행 전 다른 앱을 닫는다 (한 번 메모리 부족으로 실행이 죽었다).
4. 바로 돌릴 수 있는 예: `npm run ai-eval -- --config icon-style-v0.7.2-23d-s13c-ab-ck550-40 --all` (캐시로 즉시 끝남 — 환경 확인용).
   Compact 40개 검증은 23d config를 복사해 `prompt`만 `prompts/icon-style/v0.7.2-26b-compact.txt`로 바꾸면 된다 (seed는 `render_model.seed`).

## 6. 지킬 것 (재개해도 그대로)

- 평가셋 정답 · Oracle 문구 · 개발자 기대 결과를 프롬프트 예시에 넣지 않는다. 개별 아이템을 손으로 맞추지 않는다.
- 이미지 판정은 개발자가 한다. 판정 전에 에이전트 관찰을 덧붙이지 않는다.
- 기존 결과 / 캐시를 지우거나 덮어쓰지 않는다.
- 학습 데이터(ChatGPT 생성 이미지)는 출시 전 OpenAI 최신 약관을 다시 확인한다 (E8 결과 md).

## 7. 관련 이슈 (중단 시점)

- #26 S14 Semantic Fidelity — S14-1 · S14-2 완료, S14-3 ~ S14-6 남음. **not planned로 닫힘 (2027-01-02), 재개하면 다시 연다**
- #14 E8 Style LoRA — 1차 550 사용, 2차 미채택. **not planned로 닫힘 (2027-01-02), 재개하면 다시 연다**
- 열려 있음: #11 ai-eval이 canary 생성 시간 / 메모리를 기록하지 않음 (tooling)
- 열려 있음: #3 이미지 비교 grid / 색 수치 스크립트가 저장소 밖(세션 scratchpad)에 있음 (tooling) — 이번 달 그리드도 모두 scratchpad에서 만들었다
