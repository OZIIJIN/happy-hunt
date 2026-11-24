# Icon Style v0.7.1-c — 이미지 모델 비교 (klein 4B / Iris-3B / Z-Image Turbo)

## 1. 실험 개요

- **한 줄 요약**: Style Spec을 `v0.7.1-c`로 고정하고 이미지 모델만 바꿔서 canary 12개를 그렸다.
- **배경**
  - v0.7.1-a / b / c에서 Style Spec 문구를 바꿔도 결과 차이가 작았다. 색은 a = 갈색, b = 주황, c = 살구색으로 쏠렸고, 스티커 외곽선도 아이템마다 달랐다 (김치찌개는 외곽선이 없었다).
  - 모델(klein 4B, 4 steps 증류 모델)이 프롬프트를 약하게 따르는 것이 원인일 수 있다.
- **질문**: 같은 Style Spec에서 모델을 바꾸면 그림 품질과 세트 일관성이 좋아지는가? 근본 질문("얼굴 없이 실루엣 자체가 귀여운가")에 더 가까워지는가?
- **고정 조건**
  - Style Spec: `poc/ai-evaluation/prompts/icon-style/v0.7.1-c.txt`
  - 입력: v0.7.0-s11 icon_subject (아래 표), canary 12개
  - seed 42, 1024² → 512 / 64, 참조 이미지 없음
- **모델별 설정** (`poc/ai-evaluation/configs/icon-style-v0.7.1-c-*.json`의 `options.render_model`)

| 모델 | 버전 | 설정 | 1장 시간 |
|---|---|---|---|
| FLUX.2 klein 4B (현재 기본) | `v0.7.1-c` | mflux q8, 4 steps, guidance 1.0 | 약 1분 |
| Iris-3B | `v0.7.1-c-iris` | `mflux-generate-iris`, q8, 4 steps | 약 1분 |
| Z-Image Turbo | `v0.7.1-c-zimage` | `mflux-generate-z-image-turbo`, `mflux-save`로 미리 양자화한 q8, 9 steps | 약 3분 |
| FLUX.2 klein 4B Base | (실행 안 함) | 미리 양자화한 q8, 50 steps, guidance 4.0 | **약 19분** (1장 측정 1143초, 최대 메모리 9.9GB) |
| Qwen-Image | (실행 안 함) | — | 메모리 위험 (24GB Mac) |

- klein 4B Base는 1장에 19분이라 12장에 약 3시간 50분이 걸린다. 서비스에서 변형마다 한 번 생성한다 해도 부담이 커서 이번 비교에서 뺐다.
- Z-Image는 처음에 매 호출마다 양자화를 다시 해서 스왑이 가득 찼다 (장당 10분 이상). `mflux-save`로 q8 모델을 저장해 쓰도록 바꾼 뒤 약 3분으로 줄었다.

## 2. 결과 비교

512px asset (110px로 표시). 1~3행 = klein 4B / Iris-3B / Z-Image Turbo.

| 모델 | 책 | 강아지 | 딸기 케이크 | 노을 | 수영 | 카페 |
|---|---|---|---|---|---|---|
| klein 4B (v0.7.1-c) | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-002.png" width="110" alt="책 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-003.png" width="110" alt="강아지 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-004.png" width="110" alt="노을 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-005.png" width="110" alt="수영 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-030.png" width="110" alt="카페 v0.7.1-c"> |
| Iris-3B | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-002.png" width="110" alt="책 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-003.png" width="110" alt="강아지 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-004.png" width="110" alt="노을 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-005.png" width="110" alt="수영 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-030.png" width="110" alt="카페 v0.7.1-c-iris"> |
| Z-Image Turbo | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-002.png" width="110" alt="책 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-003.png" width="110" alt="강아지 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-001.png" width="110" alt="딸기 케이크 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-004.png" width="110" alt="노을 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-005.png" width="110" alt="수영 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-030.png" width="110" alt="카페 v0.7.1-c-zimage"> |

| 모델 | 꽃다발 | 우산 | 김치찌개 | 별똥별 | 보름달 | 고드름 |
|---|---|---|---|---|---|---|
| klein 4B (v0.7.1-c) | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-037.png" width="110" alt="우산 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-012.png" width="110" alt="보름달 v0.7.1-c"> | <img src="../ai-evaluation/results/v0.7.1-c/canary/icon-016.png" width="110" alt="고드름 v0.7.1-c"> |
| Iris-3B | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-037.png" width="110" alt="우산 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-012.png" width="110" alt="보름달 v0.7.1-c-iris"> | <img src="../ai-evaluation/results/v0.7.1-c-iris/canary/icon-016.png" width="110" alt="고드름 v0.7.1-c-iris"> |
| Z-Image Turbo | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-011.png" width="110" alt="꽃다발 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-037.png" width="110" alt="우산 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-006.png" width="110" alt="김치찌개 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-021.png" width="110" alt="별똥별 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-012.png" width="110" alt="보름달 v0.7.1-c-zimage"> | <img src="../ai-evaluation/results/v0.7.1-c-zimage/canary/icon-016.png" width="110" alt="고드름 v0.7.1-c-zimage"> |

icon_subject (v0.7.0-s11):

| 아이템 | icon_subject |
|---|---|
| 책 | Book, open book |
| 강아지 | Dog head |
| 딸기 케이크 | Strawberry Cake, Layered cake with strawberry slices |
| 노을 | Setting sun silhouette |
| 수영 | Pool |
| 카페 | Coffee cup |
| 꽃다발 | Bouquet, Hand with flowers |
| 우산 | Umbrella, Closed umbrella shape |
| 김치찌개 | Kimchi Stew, Pot with bubbling stew |
| 별똥별 | Falling star streak |
| 보름달 | Circle with crescent moon arc |
| 고드름 | Frozen geometric shard |

## 3. 관찰

| | klein 4B | Iris-3B | Z-Image Turbo |
|---|---|---|---|
| 사물에 얼굴 / 캐릭터 | 적음 (꽃다발의 꽃 하나, 별똥별) | **많음**: 책, 노을, 카페, 별똥별, 보름달, 고드름에 얼굴. 수영 풀에 작은 동물 | **곰 캐릭터 7개**: 책, 수영, 카페(컵 자체가 곰), 꽃다발, 우산, 김치찌개, 별똥별. 고드름에 얼굴 |
| 색 | 전체가 살구색으로 쏠림 | 조금 더 선명함. 김치찌개 빨강, 수영 물 파랑이 살아 있음 | 베이지 / 크림으로 쏠림. 살구색보다는 덜함 |
| 외곽선 / 스티커 | 얇고 아이템마다 다름. 김치찌개는 외곽선 없음 | 굵고 일정 | 굵고 가장 일정 |
| 배경 | 흰색 | **회색 배경** (스티커 바깥) | 흰색 |
| 실루엣 | 작고 납작함 | 통통하고 큼 | 통통하고 가장 큼 |
| 형태가 좋은 것 | 우산, 카페 | 김치찌개(김치가 보임), 딸기 케이크, 우산 | 딸기 케이크, 보름달, 고드름 형태 |
| 형태 실패 | 노을(살구색 덩어리), 별똥별(빵 모양), 수영(대야) | 별똥별(캐릭터) | 노을(그냥 원) |

보름달(`Circle with crescent moon arc`)과 고드름(`Frozen geometric shard`)은 icon_subject 문구 문제라 스타일 실패로 세지 않는다 (`known-issues.md`).

## 4. 해석

1. **모델을 바꾸면 그림 품질과 세트 일관성은 확실히 좋아진다.** Iris와 Z-Image 모두 선이 굵어지고, 실루엣이 통통해지고, 스티커 외곽선이 모든 아이템에서 맞춰졌다.
   "Style Spec을 바꿔도 결과가 안 바뀐다"는 느낌은 klein 4B가 프롬프트를 약하게 따르는 탓일 가능성이 크다.
2. **대신 큰 모델은 c 프롬프트를 그대로 따라서 문제가 커졌다.** c의 `cute cozy …`와 `animals may have minimal simple facial features` 줄 때문에
   Iris는 사물에 얼굴을 붙였고, Z-Image는 곰 캐릭터를 그려 넣었다. 근본 질문("얼굴 없이 실루엣 자체가 귀여운 것")과 반대 방향이다.
   → 이번 실패는 모델보다 **c 프롬프트가 프롬프트를 잘 따르는 모델에서 드러난 것**이다.
3. 색 쏠림(살구색 / 베이지)은 모델이 바뀌어도 남는다. `warm`, `cozy`, `brown` 계열 단어의 영향으로 본다 (a / b / c에서도 같은 경향).

## 5. 결론과 다음 단계

- klein 4B: 빠르지만 스타일을 통제하기 어렵다.
- Iris-3B: 일관성은 좋지만 회색 배경이 매번 나와 후처리가 필요하다.
- **Z-Image Turbo: 그림 품질과 일관성이 가장 좋다 → 다음 Style Spec 실험의 후보 모델.** (12장 약 36분)
- klein 4B Base, Qwen-Image: 속도 / 메모리 때문에 보류.

다음 후보 `v0.7.1-d` (Z-Image로 실행):
- c에서 `cute`, `cozy`, `warm`, `brown`, `animals … facial features` 줄을 뺀다.
- `plain objects only`, `no characters`, `the subject alone`처럼 무엇을 그릴지 긍정형으로 적는다.
- 확인할 것: 곰 / 얼굴이 사라져도 Z-Image의 통통한 실루엣과 일관된 스티커가 남는가.

판단은 개발자가 위 그리드를 직접 보고 한다 (이미지 judge 미사용).
