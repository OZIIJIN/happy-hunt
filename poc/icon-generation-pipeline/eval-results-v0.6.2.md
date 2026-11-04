# Icon Generation v0.6.2 — 참조 이미지 4장 (샘플 5개, vs v0.6.1-s7-mflux)

## 1. 실험 개요

- **질문**: 텍스트 Style Spec(s7)은 그대로 두고 **스타일 기준 아이콘 4장을 참조 이미지로 넣으면**, 원하는 스타일에 더 가까워지는가? (설계 문서 6절 Phase 2 "Reference Image")
- **버전**: v0.6.1(Style Spec 단계) 다음의 **v0.6.2 = 참조 이미지 단계**. 기준은 `v0.6.1-s7-mflux`(참조 없음)다.
- **변경**: `CONFIG.referenceImages`에 4장을 지정했다. 참조가 있으면 `generateImage()`가 `mflux-generate-flux2-edit --image-paths <참조들>`를 호출한다. `promptVersion: "icon-v0.6.2-ref4"`
- **고정 조건 (s7-mflux와 동일)**
  - s7 Style Spec, Content Prompt, 한국어 입력 `items-sample5.json`
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0, 후처리
- **참조 이미지**: 사용자가 준비한 `references/` 5장 중 4장
  - klein 참조 권장 한도(BFL 문서 기준 4장)에 맞춰, 추상 기호인 하트(`01-heart-512.png`)는 뺐다.
  - 음식/자연/사물/동물을 하나씩 덮는 조합이다.
  - 공통 스타일: 두꺼운 검은 손그림 외곽선, 단색 저채도 면, 음영 없음, 흰 배경, 사물은 얼굴 없음, 곰만 점눈

| 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|
| <img src="references/02-bread-512.png" width="110" alt="빵"> | <img src="references/03-plant-512.png" width="110" alt="화분"> | <img src="references/04-cup-512.png" width="110" alt="컵"> | <img src="references/05-bear-512.png" width="110" alt="곰"> |

- **로그**: `generation-run-v0.6.2-ref4-sample5.log`. metadata에 `reference_images`가 기록된다.

## 2. 결과 비교

512px asset (140px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.png" width="140" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.png" width="140" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.png" width="140" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.png" width="140" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2-ref4 | <img src="generated-icons/icon-v0.6.2-ref4/01-딸기-케이크.png" width="140" alt="딸기 케이크 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/02-책.png" width="140" alt="책 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/03-강아지.png" width="140" alt="강아지 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/04-노을.png" width="140" alt="노을 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/05-수영.png" width="140" alt="수영 icon-v0.6.2-ref4"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2-ref4 | <img src="generated-icons/icon-v0.6.2-ref4/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/02-책.64.png" width="64" alt="책 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/04-노을.64.png" width="64" alt="노을 icon-v0.6.2-ref4"> | <img src="generated-icons/icon-v0.6.2-ref4/05-수영.64.png" width="64" alt="수영 icon-v0.6.2-ref4"> |

## 3. 관찰

| 아이템 | v0.6.1-s7-mflux (참조 없음) | v0.6.2-ref4 (참조 4장) |
|---|---|---|
| 딸기 케이크 | 크림 + 체리 같은 열매 + 점눈 | 더 작고 단순해졌다. 열매가 꼭지 달린 딸기 모양에 가까워졌다. 점눈은 남았다 |
| 책 | 닫힌 책 + 웃는 얼굴 | 상자 같은 책 + 점 하나. 얼굴이 거의 사라졌다. 책보다 상자나 우유팩처럼 보인다 |
| 강아지 | 강아지 머리 (늘어진 귀, 주둥이) | ❌ **곰 머리가 됐다**(둥근 귀, 주둥이 없음, 볼터치). 참조의 곰 얼굴이 그대로 새어 들어왔다 |
| 노을 | 분홍 머리카락 얼굴 | 거의 같은 형태가 더 작아졌다. 여전히 노을이 아니다 |
| 수영 | 팔 든 사람 + 구름 같은 물 | 거의 같다. 웃는 얼굴로 바뀌었다 |

- **스타일은 참조 쪽으로 조금 움직였다.** 형태가 더 작고 단순해졌고, 색 수가 줄었고, 외곽선은 갈색 손그림 선으로 통일됐다. 다만 참조의 핵심 특징인 **두꺼운 검은 외곽선**까지는 따라오지 않았다.
- **내용 누출이 실제로 나왔다.** 강아지가 곰이 됐다. 참조 중 동물이 곰 하나뿐이라, 동물 category 아이템이 곰 얼굴을 따라간 것으로 보인다. 앞서 예상한 "참조 내용 누출"의 직접 사례다.
- **텍스트 Style Spec(s7)과 참조가 충돌한다.** s7의 `thin dark brown outline`과 참조의 두꺼운 검은 선이 섞여서 중간(보통 굵기 갈색)으로 나왔다. 참조 효과를 제대로 보려면 Style Spec을 "참조 스타일을 따르라" 쪽으로 줄이는 다음 실험이 필요하다.
- **노을 문제는 참조로도 안 풀렸다.** Content Prompt / `icon_subject` 과제라는 판단이 그대로 유지된다.

## 4. 자동 지표

| 지표 | v0.6.1-s7-mflux | v0.6.2-ref4 | 비고 |
|---|---|---|---|
| Success Rate | 100% | 100% | |
| Latency (2~5번째) | 53.8~56.7s | **112.2~114.5s** | 약 2배 (참조 토큰만큼 attention 증가) |
| Peak Memory | 12.1~12.2GB | **17.1GB** | +4.9GB. 24GB Mac에서 여유가 7GB 남짓이다 |
| Mean Saturation | 0.220 | 0.219 | |
| High Saturation Pixel Ratio | 0 | 0 | |
| Top-3 Color Coverage | 0.809 | **0.869** | 참조처럼 색이 단순해졌다 |
| Foreground Color Count | 5.8 | **4.8** | |
| Foreground Area Ratio* | 0.130 | 0.109 | 참조의 작은 피사체 크기까지 따라 작아졌다 |
| Center Offset | 0.023 | **0.013** | |
| Background Purity | 0.991 | **0.999** | |
| Raw / 512 / 64 평균 | 353.9 / 109.1 / 8.7KB | 357.2 / 112.0 / 9.5KB | 64px 크기는 mflux PNG metadata 영향 |

- 색 단순화와 배치 지표는 참조 쪽으로 좋아졌다. 그 대신 **latency 2배, peak memory +4.9GB**가 든다. 100개 확장이면 아이템당 약 2분, 100개에 3시간 이상이다.

## 5. 판단

- **참조 이미지는 동작하고, 효과도 있다.** 단순화, 색 수 감소, 배치 안정화가 눈과 지표 양쪽에서 보인다.
- 하지만 이번 조합으로는 두 가지 문제가 있다.
  1. **내용 누출**: 강아지가 곰이 됐다. 참조를 category별로 1장씩 두면 그 category 아이템이 참조를 베끼는 경향이 있다.
  2. **텍스트 Style Spec과 충돌**: 외곽선 굵기와 색이 참조와 s7의 중간으로 나왔다.
- 다음 후보:
  - **(a) Style Spec 축소**: s7 Style Spec을 "match the style of the reference images" 중심으로 줄여서 참조가 스타일을 주도하게 한다.
  - **(b) 참조 구성 변경**: 동물 참조를 빼거나, 생성 대상과 겹치지 않는 대상으로 참조를 고른다(누출 완화).
  - **(c) 참조 장수 줄이기**: 2장으로 줄여서 비용(latency/memory) 대비 효과를 확인한다.
- 비용(2배 latency, 17GB)이 커서, 실제 서비스 경로에 넣으려면 참조 장수를 최소화하는 쪽이 현실적이다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | s7-mflux | | | | | |
| 딸기 케이크 | ref4 | | | | | |
| 책 | s7-mflux | | | | | |
| 책 | ref4 | | | | | |
| 강아지 | s7-mflux | | | | | |
| 강아지 | ref4 | | | | | |
| 노을 | s7-mflux | | | | | |
| 노을 | ref4 | | | | | |
| 수영 | s7-mflux | | | | | |
| 수영 | ref4 | | | | | |
