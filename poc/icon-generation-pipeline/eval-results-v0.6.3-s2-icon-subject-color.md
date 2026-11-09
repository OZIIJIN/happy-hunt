# Icon Generation v0.6.3-s2 — icon_subject에 주색 추가 (샘플 5개, vs v0.6.3-s1)

## 1. 실험 개요

- **v0.6.3-s1의 남은 문제**
  - 책 표지가 무지갯빛 그라데이션으로 나왔다.
  - 튜브가 분홍이라 도넛처럼 보였다.
  - 해가 연한 살구색이었다.
- **가설**: 셋 다 "대상이 무슨 색이어야 하는지" 정보가 없어서 `pastel`이 색을 정했다.
  - 특히 책·튜브처럼 고유색이 없는 대상에서 심했다.
  - `icon_subject`에 주색 하나를 넣으면 고쳐질 것이다.
- **변경 (Content Prompt 입력만)**: `items-sample5.en.json`의 `icon_subject`에 주색 1개를 명사 바로 앞에 넣었다. `promptVersion: "icon-v0.6.3-s2"`

| 아이템 | v0.6.3-s1 | v0.6.3-s2 |
|---|---|---|
| Strawberry cake | a slice of cake with white cream and one strawberry on top | ... one **red** strawberry on top |
| Book | a closed hardcover book seen from the front | a closed **red** hardcover book seen from the front |
| Puppy | a puppy's face with two floppy ears | a **light brown** puppy's face with two floppy ears |
| Sunset | a half sun sinking behind a straight horizon line | an **orange** half sun sinking behind a straight horizon line |
| Swimming | a swim ring floating on a few small water waves | a **blue** swim ring floating on a few small water waves |

- **색을 정한 규칙**
  - 고유색이 있으면 대표색을 넣었다.
  - 고유색이 없으면 흔한 색 하나를 고정으로 넣었다.
  - 색은 메모에서 가져오지 않는다. 도감은 아이템 종류마다 아이콘 하나를 재사용하기 때문이다.
- **고정 조건 (v0.6.3-s1과 동일)**
  - v0.6.3-s1 Style Spec (`one solid flat color`, `bright pastel tones`, 점눈 규칙 없음)
  - 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.3-s2.log`

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s1"> |
| icon-v0.6.3-s2 | <img src="generated-icons/icon-v0.6.3-s2/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s2"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s1"> |
| icon-v0.6.3-s2 | <img src="generated-icons/icon-v0.6.3-s2/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s2"> |

## 3. 관찰

| 아이템 | v0.6.3-s1 | v0.6.3-s2 |
|---|---|---|
| 딸기 케이크 | 조각 케이크 + 분홍 딸기 | ✅ 딸기가 조금 더 빨개졌다. 나머지는 같다 |
| 책 | 무지갯빛 그라데이션 표지 | ✅ **산호빛 빨강 한 색 표지.** 색 섞임이 완전히 사라졌다 |
| 강아지 | 피치 얼굴 + 흰 주둥이 | ✅ 연갈색 한 톤 얼굴. 목과 어깨까지 조금 그려졌다 |
| 노을 | 연한 살구색 반쪽 해 + 지평선 | ❌ **오렌지(과일) 단면**이 나왔다. 과즙 칸이 있는 원 + 가로선 |
| 수영 | 분홍 튜브(도넛처럼 보임) | ✅ **하늘색 튜브.** 도넛 느낌이 사라졌다. 대신 물결은 흰색 윤곽만 남았다 |

- **가설은 맞았다.** 색을 정해주자 책의 색 섞임과 튜브의 도넛화가 둘 다 사라졌다. 책의 무지갯빛은 표현 문제가 아니라 "색 정보 없음" 문제였다.
- **새 문제: 색 단어가 다른 뜻으로 읽힐 수 있다.**
  - `orange half sun`의 `orange`가 색이 아니라 **과일 오렌지**로 읽혔다.
  - `half`와 합쳐져 "반으로 자른 오렌지"(단면)가 되고, 지평선은 가로선으로만 남았다.
  - 색 이름을 고를 때 사물 이름과 겹치는 단어(orange, peach, lime, cherry 등)는 피하거나 `orange-colored`, `red-orange`처럼 써야 한다.
- 수영 물결은 `blue`가 튜브에만 붙고 물에는 색이 안 들어갔다. 대상 하나에 색 하나를 붙이는 방식이라 예상된 결과다. 물결은 보조 요소라 지금은 큰 문제는 아니다.
- 형태는 노을을 빼면 v0.6.3-s1과 같다.

## 4. 자동 지표

| 지표 | v0.6.3-s1 | v0.6.3-s2 |
|---|---|---|
| Success Rate | 100% | 100% |
| Latency (아이템당) | 54.8~57.1s | 53.4~55.4s |
| Peak Memory | 12.1~12.2GB | 12.2GB |
| Mean Saturation | 0.154 | **0.319** |
| Saturation p90 | 0.236 | 0.439 |
| Top-3 Color Coverage | 0.846 | 0.873 |
| Foreground Color Count | 4.4 | 4.2 |
| Foreground Area Ratio* | 0.173 | 0.184 |
| Center Offset | 0.029 | 0.019 |
| Background Purity | 0.987 | 0.998 |

- 채도가 2배로 올랐다(책 0.091 → 0.423, 노을 0.175 → 0.495).
  - 노을 수치는 오렌지 과일 단면 때문이므로 "좋아졌다"는 뜻이 아니다.
  - 책 0.423은 파스텔보다 진한 쪽이다. 참조 그림체보다 조금 진한지 확인이 필요하다.
- Background Purity가 0.999 수준으로 돌아왔다. s1에서 낮았던 건 옅은 무지갯빛 표지가 배경으로 잡힌 측정 오차였다는 것과 맞는다.

## 5. 판단

- **`icon_subject`에 주색을 넣는 방향은 채택한다.** 책·튜브처럼 고유색이 없는 대상의 색 문제가 Style Spec이 아니라 Content 쪽에서 풀렸다.
- **노을만 다시 본다.** `orange` → 과일 오해를 피하는 표현으로 바꾼다.
  - 후보 1: `a red-orange half sun sinking behind a straight horizon line`
  - 후보 2: `a half sun in warm orange color sinking behind a straight horizon line`
- `icon_subject` 색 규칙에 추가할 것
  - 색 이름이 사물 이름과 겹치면(orange, peach, lime, cherry, lemon …) `red-orange`, `orange-colored`처럼 색임이 분명한 표현을 쓴다.
- 이후 과제
  - 노을 수정 확인
  - gemma3로 `icon_subject`(형태 + 색) 자동 생성
  - 100개 실행으로 고유색 없는 OBJECT들(Diary, Gift, Photo album 등)에서 같은 효과가 나는지 확인
