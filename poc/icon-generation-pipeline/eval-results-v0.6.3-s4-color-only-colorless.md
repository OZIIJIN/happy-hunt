# Icon Generation v0.6.3-s4 — 고유색 없는 대상에만 색 넣기 (샘플 5개, vs v0.6.3-s1 / s2)

## 1. 실험 개요

- **한 줄 요약**: 고유색이 없는 대상(책, 튜브)에만 `icon_subject`에 색을 넣고, 고유색이 있는 대상(딸기 케이크, 강아지, 노을)은 색을 뺀다.
- **배경**
  - s1(색 없음)에서는 책이 무지갯빛, 튜브가 분홍 도넛처럼 나왔다. 고유색이 없는 대상이라 `pastel`이 색을 정했다.
  - s2(전부 색 추가)에서는 책·튜브가 고쳐졌지만, 노을이 과일 오렌지 단면으로 나왔다.
  - s3(`red-orange`)는 반쪽 해를 되찾았지만, s1보다 진하고 해 안에 그라데이션이 생겼다. 노을은 s1이 가장 낫다고 판단했다.
- **가설**: 고유색이 있는 대상은 모델이 알아서 파스텔 톤으로 맞춘다. 색은 고유색이 없는 대상에만 필요하다.
- **변경 (`items-sample5.en.json`의 `icon_subject`만)** `promptVersion: "icon-v0.6.3-s4"`

| 아이템 | 고유색 | icon_subject |
|---|---|---|
| Strawberry cake | 있음 | a slice of cake with white cream and one strawberry on top |
| Book | 없음 | a closed **red** hardcover book seen from the front |
| Puppy | 있음 | a puppy's face with two floppy ears |
| Sunset | 있음 | a half sun sinking behind a straight horizon line |
| Swimming | 없음 | a **blue** swim ring floating on a few small water waves |

- **고정 조건 (s1~s3와 동일)**
  - v0.6.3-s1 Style Spec, 참조 이미지 없음
  - mflux 0.24.0 `flux2-klein-4b` q8, seed 42, 1024², steps 4, guidance 1.0
- **로그**: `generation-run-v0.6.3-s4.log`

## 2. 결과 비교

512px asset (130px로 표시):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s1"> |
| icon-v0.6.3-s2 | <img src="generated-icons/icon-v0.6.3-s2/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s2"> |
| icon-v0.6.3-s4 | <img src="generated-icons/icon-v0.6.3-s4/01-Strawberry-cake.png" width="130" alt="01-Strawberry-cake icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/02-Book.png" width="130" alt="02-Book icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/03-Puppy.png" width="130" alt="03-Puppy icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/04-Sunset.png" width="130" alt="04-Sunset icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/05-Swimming.png" width="130" alt="05-Swimming icon-v0.6.3-s4"> |

64px preview (원본 크기):

| 버전 | 딸기 케이크 | 책 | 강아지 | 노을 | 수영 |
|---|---|---|---|---|---|
| icon-v0.6.3-s1 | <img src="generated-icons/icon-v0.6.3-s1/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s1"> | <img src="generated-icons/icon-v0.6.3-s1/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s1"> |
| icon-v0.6.3-s2 | <img src="generated-icons/icon-v0.6.3-s2/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s2"> | <img src="generated-icons/icon-v0.6.3-s2/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s2"> |
| icon-v0.6.3-s4 | <img src="generated-icons/icon-v0.6.3-s4/01-Strawberry-cake.64.png" width="64" alt="01-Strawberry-cake icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/02-Book.64.png" width="64" alt="02-Book icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/03-Puppy.64.png" width="64" alt="03-Puppy icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/04-Sunset.64.png" width="64" alt="04-Sunset icon-v0.6.3-s4"> | <img src="generated-icons/icon-v0.6.3-s4/05-Swimming.64.png" width="64" alt="05-Swimming icon-v0.6.3-s4"> |

## 3. 관찰

| 아이템 | 색 | v0.6.3-s4 |
|---|---|---|
| 딸기 케이크 | 없음 | ✅ s1과 같은 결과. 분홍 딸기 + 피치/크림 시트 |
| 책 | red | ✅ s2와 같은 결과. 산호빛 빨강 한 색 표지 |
| 강아지 | 없음 | ✅ s1과 같은 결과. 피치 얼굴 + 흰 주둥이 |
| 노을 | 없음 | ✅ s1과 같은 결과. 연한 살구색 반쪽 해 + 연두 땅 |
| 수영 | blue | ✅ s2와 같은 결과. 하늘색 튜브 + 흰 물결 윤곽 |

- **5개 모두 지금까지 중 가장 나은 결과의 조합이 한 버전에 모였다.**
  - 무지갯빛 책, 도넛 같은 튜브, 과일 오렌지 노을이 모두 없다.
  - 고유색이 있는 대상은 파스텔 톤을 유지한다.
- **같은 입력이면 같은 이미지가 나온다(재현성 확인).** 아이템별 지표가 입력이 같은 이전 버전과 소수점까지 일치했다.
  - 딸기 케이크·강아지·노을 = s1
  - 책·수영 = s2
  - 즉 seed 42 고정에서 mflux 출력은 결정적이다. 아이템 하나만 바꿔 다시 돌려도 나머지 결과는 변하지 않는다.
- 남은 관찰 포인트: 책(0.423)과 튜브(0.246)는 색을 넣은 대상이라 고유색 대상(0.165~0.198)보다 진하다. 도감에서 나란히 볼 때 톤 차이가 거슬리는지는 100개 결과에서 본다.

## 4. 자동 지표

| 지표 | v0.6.3-s1 | v0.6.3-s2 | v0.6.3-s4 |
|---|---|---|---|
| Success Rate | 100% | 100% | 100% |
| Latency (아이템당) | 54.8~57.1s | 53.4~55.4s | 56.4~57.4s |
| Peak Memory | 12.1~12.2GB | 12.2GB | 12.1~12.2GB |
| Mean Saturation | 0.154 | 0.319 | 0.241 |
| Saturation p90 | 0.236 | 0.439 | 0.331 |
| Top-3 Color Coverage | 0.846 | 0.873 | 0.857 |
| Foreground Color Count | 4.4 | 4.2 | 4.6 |
| Foreground Area Ratio* | 0.173 | 0.184 | 0.177 |
| Center Offset | 0.029 | 0.019 | 0.025 |
| Background Purity | 0.987 | 0.998 | 0.998 |

## 5. 판단

- **v0.6.3-s4를 새 기준점으로 삼는다.** 샘플 5개가 모두 의도한 형태와 색으로 나온다.
- **`icon_subject` 색 규칙 확정**
  1. 고유색이 **없는** 대상(책, 튜브, 선물 상자 등)만 흔한 색 하나를 명사 바로 앞에 넣는다 (`a red book`).
  2. 고유색이 **있는** 대상(해, 딸기, 강아지 등)은 색을 쓰지 않는다.
  3. 색은 메모에서 가져오지 않는다 (도감은 아이템 종류마다 아이콘 하나를 재사용).
  4. 사물 이름과 겹치는 색 이름(orange, peach, lime, cherry …)은 쓰지 않는다.
- 다음 단계
  - gemma3로 `icon_subject` 자동 생성 (위 규칙을 생성 프롬프트에 넣는다)
  - 100개 실행: 고유색 판단이 애매한 대상(강아지처럼 색이 다양한 동물, 꽃 등)과 고유색 없는 OBJECT들을 확인
