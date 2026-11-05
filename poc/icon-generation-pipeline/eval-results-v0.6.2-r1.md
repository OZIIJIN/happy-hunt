# Icon Generation v0.6.2-r1 — 참조 이미지 역할 지시 추가 (샘플 5개, vs v0.6.2)

## 1. 실험 개요

- **v0.6.2의 문제**: 프롬프트에 참조 이미지 이야기가 없어서, 모델이 참조를 스타일 견본이 아니라 편집/합성 재료로 읽은 것으로 보였다.
  - 강아지가 참조의 곰 얼굴이 됐다.
  - 참조의 두꺼운 검은 선은 따라오지 않았다.
- **r1의 가설**: 참조의 **역할**("그림체만 가져오고 대상은 베끼지 말라")을 명시하면 내용 누출이 줄고 스타일은 더 따라온다.
- **변경**: `REFERENCE_ROLE_INSTRUCTION`을 추가했다. 참조가 있을 때만 Content Prompt와 Style 사이에 들어간다. `promptVersion: "icon-v0.6.2-r1"`

```text
Reference images: use the reference images only as style references for the drawing style.
Do not copy, combine, or include the objects shown in the reference images.
Draw only the subject described above, in the same drawing style as the reference images.
```

- 선 굵기나 색 같은 구체적 스타일 묘사는 일부러 넣지 않았다. 이번 변수는 역할 지시 하나다.
- **고정 조건 (v0.6.2와 동일)**
  - 참조 4장(빵/화분/컵/곰), s7 Style Spec, Content Prompt, 한국어 입력 `items-sample5.json`
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.2-r1-sample5.log`

참조 이미지:

| 빵 | 화분 | 컵 | 곰 |
|---|---|---|---|
| <img src="references/02-bread-512.png" width="100" alt="빵"> | <img src="references/03-plant-512.png" width="100" alt="화분"> | <img src="references/04-cup-512.png" width="100" alt="컵"> | <img src="references/05-bear-512.png" width="100" alt="곰"> |

## 2. 결과 비교

512px asset (130px로 표시). 첫 줄은 참조 없음 기준이다.

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.png" width="130" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.png" width="130" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.png" width="130" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.png" width="130" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2 | <img src="generated-icons/icon-v0.6.2/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/02-책.png" width="130" alt="책 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/03-강아지.png" width="130" alt="강아지 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/04-노을.png" width="130" alt="노을 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/05-수영.png" width="130" alt="수영 icon-v0.6.2"> |
| icon-v0.6.2-r1 | <img src="generated-icons/icon-v0.6.2-r1/01-딸기-케이크.png" width="130" alt="딸기 케이크 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/02-책.png" width="130" alt="책 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/03-강아지.png" width="130" alt="강아지 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/04-노을.png" width="130" alt="노을 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/05-수영.png" width="130" alt="수영 icon-v0.6.2-r1"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.1-s7-mflux | <img src="generated-icons/icon-v0.6.1-s7-mflux/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/02-책.64.png" width="64" alt="책 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/04-노을.64.png" width="64" alt="노을 icon-v0.6.1-s7-mflux"> | <img src="generated-icons/icon-v0.6.1-s7-mflux/05-수영.64.png" width="64" alt="수영 icon-v0.6.1-s7-mflux"> |
| icon-v0.6.2 | <img src="generated-icons/icon-v0.6.2/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/02-책.64.png" width="64" alt="책 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/04-노을.64.png" width="64" alt="노을 icon-v0.6.2"> | <img src="generated-icons/icon-v0.6.2/05-수영.64.png" width="64" alt="수영 icon-v0.6.2"> |
| icon-v0.6.2-r1 | <img src="generated-icons/icon-v0.6.2-r1/01-딸기-케이크.64.png" width="64" alt="딸기 케이크 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/02-책.64.png" width="64" alt="책 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/03-강아지.64.png" width="64" alt="강아지 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/04-노을.64.png" width="64" alt="노을 icon-v0.6.2-r1"> | <img src="generated-icons/icon-v0.6.2-r1/05-수영.64.png" width="64" alt="수영 icon-v0.6.2-r1"> |

## 3. 관찰

| 아이템 | v0.6.2 (참조 4장) | v0.6.2-r1 (+ 역할 지시) |
|---|---|---|
| 딸기 케이크 | 1단 케이크 + 딸기 + 점눈 | 2단 케이크 + 딸기 + 점눈. 거의 같다 |
| 책 | 상자 같은 책 + 점 하나 | ❌ **손잡이가 달린 머그컵 + 책 페이지**가 됐다. 참조의 컵이 섞였다 |
| 강아지 | 곰 머리 | ❌ **여전히 곰 머리**다 |
| 노을 | 분홍 머리카락 얹은 얼굴 | ❌ 점눈만 있는 분홍 둥근 덩어리. 더 나빠졌다 |
| 수영 | 팔 든 사람 + 구름 같은 물 | ⚠️ 머리에 **곰 귀**가 생겼다 |

- **가설과 반대 결과가 나왔다. 내용 누출이 오히려 늘었다.**
  - v0.6.2: 누출 1건(강아지 → 곰)
  - r1: 누출 3건(책 → 컵, 강아지 → 곰, 수영 → 곰 귀)
- 원인 추정:
  1. **부정 지시가 오히려 대상을 떠올리게 한다.** "Do not copy … the objects shown in the reference images"는 참조 속 대상을 프롬프트에서 다시 가리킨다. FLUX의 text encoder는 부정("do not")을 잘 처리하지 못해서, "참조의 대상"이라는 말 자체가 그 대상 쪽으로 끌어당기는 신호가 된 것으로 보인다. Style Spec의 `no faces`가 얼굴을 끌어오던 것과 같은 패턴이다.
  2. **"in the same drawing style as the reference images"가 참조와의 연결을 더 강하게 만든다.** 참조를 더 많이 보라는 지시가 스타일만이 아니라 내용까지 더 많이 가져오게 했다.
  3. **4B distilled 모델은 "스타일만 가져오고 내용은 버려라"를 텍스트로 구분하기 어렵다.** 참조 토큰은 attention으로 들어오기 때문에, 텍스트로 일부 특징만 골라서 쓰게 하는 제어는 약하다.
- 스타일 자체는 v0.6.2와 거의 같다. 외곽선은 여전히 중간 굵기 갈색이고, 참조의 두꺼운 검은 선까지는 오지 않았다.

## 4. 자동 지표

| 지표 | v0.6.1-s7-mflux (참조 없음) | v0.6.2 | v0.6.2-r1 |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 53.8~56.7s | 112.2~114.5s | 110.5~113.8s |
| Peak Memory | 12.1~12.2GB | 17.1GB | 17.1~17.2GB |
| Mean Saturation | 0.220 | 0.219 | 0.210 |
| Top-3 Color Coverage | 0.809 | 0.869 | 0.819 |
| Foreground Color Count | 5.8 | 4.8 | 6.4 |
| Foreground Area Ratio* | 0.130 | 0.109 | 0.105 |
| Center Offset | 0.023 | 0.013 | 0.017 |
| Background Purity | 0.991 | 0.999 | 0.998 |

- 프롬프트가 3문장 늘었지만 latency와 메모리는 같다. 비용은 참조 장수가 결정한다.
- 색/배치 지표는 v0.6.2와 비슷하거나 조금 나빠졌다. 딸기 케이크 Top-3가 0.81에서 0.60으로 떨어졌다(2단 케이크로 색이 늘어남).

## 5. 판단

- **"참조를 스타일로만 써라"는 텍스트 역할 지시는 효과가 없고, 오히려 누출을 늘렸다.** r1은 채택하지 않는다.
- 이 결과로 보면, **내용 누출은 프롬프트가 아니라 참조 구성으로 다뤄야 한다.**
  - **참조 대상을 생성 대상과 겹치지 않게 고른다.** 지금은 곰(동물), 컵(사물)이 강아지, 책과 직접 경쟁한다.
  - **참조를 1~2장으로 줄인다.** 참조 속 대상이 적을수록 섞일 대상도 줄고, 비용도 절반 가까이 준다.
  - 극단적으로는 **대상 없는 스타일 견본**도 생각해 볼 수 있다. 예를 들어 같은 선과 색으로 그린 단순 도형(원, 별, 하트)만 참조로 쓰는 방식이다. 하트를 뺀 이번 구성과 정반대 방향이다.
- 프롬프트를 바꾼다면 부정 지시 대신 긍정 지시만 쓴다. 예: "Draw a dog in the drawing style of the reference images". 다만 대상 이름을 반복하는 정도가 한계일 가능성이 크다.
- `REFERENCE_ROLE_INSTRUCTION` 코드는 r1 재현을 위해 남겨 둔다. 다음 실험에서 빼려면 상수를 비우거나 조건을 바꾸면 된다.

## 6. 품질 평가 (수동, 미작성)

각 항목 0~2점.

| 아이템 | 버전 | Recognizability | Prompt Fidelity | Style Consistency | Small-size Legibility | Collectibility |
|---|---|---|---|---|---|---|
| 딸기 케이크 | v0.6.2 | | | | | |
| 딸기 케이크 | r1 | | | | | |
| 책 | v0.6.2 | | | | | |
| 책 | r1 | | | | | |
| 강아지 | v0.6.2 | | | | | |
| 강아지 | r1 | | | | | |
| 노을 | v0.6.2 | | | | | |
| 노을 | r1 | | | | | |
| 수영 | v0.6.2 | | | | | |
| 수영 | r1 | | | | | |
