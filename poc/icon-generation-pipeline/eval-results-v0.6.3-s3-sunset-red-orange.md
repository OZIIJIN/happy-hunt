# Icon Generation v0.6.3-s3 — 노을 색 orange → red-orange (노을 1개, vs v0.6.3-s1 / s2)

## 1. 실험 개요

- **배경**: v0.6.3-s2에서 `an orange half sun`의 `orange`가 색이 아니라 **과일 오렌지**로 읽혔다. 결과는 반으로 자른 오렌지 단면 + 가로선이었다.
- **가설**: 색 이름이 사물 이름과 겹쳐서 생긴 문제다. 색임이 분명한 `red-orange`로 바꾸면 반쪽 해가 돌아올 것이다.
- **변경**: 노을의 `icon_subject` 색 단어만 바꿨다. `promptVersion: "icon-v0.6.3-s3"`

```diff
- an orange half sun sinking behind a straight horizon line
+ a red-orange half sun sinking behind a straight horizon line
```

- **노을 1개만 실행했다.** 나머지 4개는 s2와 입력이 같으므로 s2 결과를 그대로 쓴다.
  - `items-sample5.en.json`에도 같은 값을 반영했다.
  - 실행할 때는 노을만 담은 임시 입력 파일을 썼다. 그래서 결과 파일명은 `01-Sunset`이다.
- **고정 조건 (s2와 동일)**
  - v0.6.3-s1 Style Spec, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.3-s3.log`

## 2. 결과 비교

| v0.6.3-s1 (색 없음) | v0.6.3-s2 (`orange`) | v0.6.3-s3 (`red-orange`) |
|---|---|---|
| <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.png" width="130" alt="Sunset v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.png" width="130" alt="Sunset v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s3/01-Sunset.png" width="130" alt="Sunset v0.6.3-s3"> |
| <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.64.png" width="64" alt="Sunset 64 v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.64.png" width="64" alt="Sunset 64 v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s3/01-Sunset.64.png" width="64" alt="Sunset 64 v0.6.3-s3"> |

## 3. 관찰

- ✅ **지평선 뒤로 지는 붉은 반쪽 해가 나왔다.** 12번 넘는 시도 중 처음으로 형태와 색이 모두 노을로 읽힌다.
  - 과일 단면이 사라지고 s1의 반쪽 해 + 지평선 구도로 돌아왔다.
  - 색은 연한 살구색(s1)에서 산호빛 빨강~주황으로 바뀌었다.
- ⚠️ 해 안에 **왼쪽 빨강 → 오른쪽 주황의 약한 그라데이션**이 보인다.
  - `red-orange`를 두 색으로 읽은 것으로 보인다(`one solid flat color`, `no gradients` 위반).
  - 64px에서는 거의 티가 나지 않아 지금은 허용할 수 있다. 반복되면 `a reddish orange half sun`처럼 한 색으로 읽히는 표현을 시험한다.
- s1에 있던 연두색 땅 면은 사라지고 지평선은 선 하나만 남았다. `straight horizon line` 그대로라 의도에 더 가깝다.

## 4. 자동 지표

| 지표 | v0.6.3-s1 | v0.6.3-s2 | v0.6.3-s3 |
|---|---|---|---|
| Latency | 57.1s | 55.2s | 55.3s |
| Peak Memory | 12.2GB | 12.2GB | 12.2GB |
| Mean Saturation | 0.175 | 0.495 | 0.530 |
| Top-3 Color Coverage | 0.941 | 0.868 | 0.953 |
| Foreground Color Count | 4 | 5 | 3 |
| Center Offset | 0.007 | 0.003 | 0.041 |
| Background Purity | 0.999 | 0.999 | 0.999 |

- 색 수가 3개로 줄고 Top-3 Coverage가 0.953으로 올랐다. 과일 단면의 칸 무늬가 사라진 것과 맞는다.
- 채도 0.530은 5개 아이템 중 가장 진하다. 파스텔보다는 진한 쪽이다.

## 5. 판단

- **노을은 s3로 해결된 것으로 본다.** 이제 샘플 5개가 모두 의도한 형태와 색으로 나온다. 노을은 s3, 나머지 4개는 s2 결과다.
- `icon_subject` 색 규칙 확정
  1. 주색 1개를 명사 바로 앞에 쓴다.
  2. 고유색이 있으면 대표색, 없으면 흔한 색 하나를 고정한다.
  3. 색은 메모에서 가져오지 않는다.
  4. 사물 이름과 겹치는 색 이름(orange, peach, lime, cherry, lemon …)은 `red-orange`처럼 색임이 분명한 표현으로 쓴다.
- 남은 관찰 포인트
  - 복합색 단어(`red-orange`)의 약한 그라데이션
  - 책(0.423)과 노을(0.530)의 채도가 참조 파스텔보다 진한지
- 다음 단계
  - gemma3로 `icon_subject`(형태 + 색) 자동 생성
  - 100개 실행
