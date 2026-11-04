# Image Generation Runtime 전환 검토

## 1. 배경

Happy-Hunt의 Icon Generation POC에서는 현재 `FLUX.2 Klein 4B`를 이미지 생성 모델로 사용하고 있으며, 이를 `Ollama 0.20.4`를 통해 실행하고 있다.

현재 구조는 다음과 같다.

```text
generate-icons.ts
      ↓
Ollama 0.20.4
      ↓
FLUX.2 Klein 4B
      ↓
Generated Icon
```

여기서 중요한 점은 다음과 같다.

- `FLUX.2 Klein 4B`는 **이미지 생성 모델**
- `Ollama`는 해당 모델을 실제로 로딩하고 실행하는 **inference runtime**
- 따라서 Ollama를 다른 runtime으로 교체하더라도 반드시 모델까지 바꾸는 것은 아니다.

즉, 현재 검토 중인 것은 **모델 교체가 아니라 이미지 생성 runtime 교체**다.

---

## 2. Ollama 이미지 생성 지원 현황

Ollama의 이미지 생성 기능은 처음부터 experimental 기능으로 제공됐다.

이후 Ollama는 2026-08-25 관련 이슈를 닫으면서 다음과 같이 설명했다.

> "Imagegen was experimental and has been removed for now to focus on the core runner."

즉 이미지 생성 기능은 실험 기능이었으며, core runner에 집중하기 위해 **당분간 제거된 상태**다.

### 확인된 사항

- 이미지 생성 기능은 처음부터 experimental 상태였다.
- 최신 Ollama에서는 이미지 생성 runner 자체가 제거됐다.
- `"for now"`라는 표현을 사용했기 때문에 영구 폐기인지 향후 재도입할지는 확정되지 않았다.
- 현재 Happy-Hunt에서 고정해 사용하는 `Ollama 0.20.4`에서는 기존 Text-to-Image 생성은 계속 동작한다.

따라서 현재 POC 자체가 즉시 막히는 것은 아니다.

```text
현재 Happy-Hunt POC

FLUX.2 Klein 4B
        ↓
Ollama 0.20.4
        ↓
Text-to-Image ✅
```

하지만 최신 Ollama로의 자연스러운 업그레이드 경로는 불안정하다.

---

## 3. Reference Image 실험에서의 문제

`v0.6.1`에서는 Text Prompt와 Style Spec을 조정하며 목표 레퍼런스의 스타일을 재현하려 했다.

그러나 여러 revision을 통해 다음 trade-off가 확인됐다.

```text
Content를 자세히 제공
→ 아이템 정체성은 유지
→ 디테일이 많아지고 일러스트화

Content를 단순화
→ 형태는 단순해짐
→ 아이템 정체성이 무너짐
```

따라서 `v0.6.2`부터는 텍스트 Style Spec만 사용하는 방식에서 벗어나, **Reference Image를 직접 조건으로 제공하는 방식**을 검증한다.

하지만 Ollama에서는 FLUX.2의 Reference Image / Image Editing 경로를 안정적으로 사용하기 어렵다.

현재 상황은 다음과 같다.

```text
Text-to-Image
Ollama 0.20.4
→ 가능

Reference Image / Image Editing
Ollama
→ 안정적으로 사용하기 어려움
```

따라서 Reference Image 기반 실험으로 넘어가기 위해서는 Ollama를 그대로 유지하기보다, **FLUX.2의 image-conditioned generation을 지원하는 다른 runtime으로 전환할 필요가 있다.**

---

## 4. Runtime을 바꾼다는 의미

Runtime 교체는 모델을 바꾸는 것과 다르다.

현재:

```text
generate-icons.ts
      ↓
Ollama
      ↓
FLUX.2 Klein 4B
```

전환 후보:

```text
generate-icons.ts
      ↓
MFLUX
      ↓
FLUX.2 Klein 4B
```

또는:

```text
generate-icons.ts
      ↓
Hugging Face Diffusers
      ↓
FLUX.2 Klein 4B
```

즉 `FLUX.2 Klein 4B`는 그대로 유지하고, **모델을 실행시키는 계층만 교체**하는 방식이다.

비유하면 다음과 같다.

```text
FLUX.2 Klein 4B
= 실행할 게임

Ollama / MFLUX / Diffusers
= 게임을 실행하는 콘솔
```

현재 문제는 모델 자체가 아니라, 현재 사용 중인 runtime인 Ollama가 이미지 생성 기능을 장기적으로 안정적으로 지원하지 않는다는 점이다.

---

## 5. Runtime 후보

### 5.1 MFLUX

MFLUX는 Apple Silicon 환경에서 이미지 생성 모델을 실행하기 위한 MLX 기반 runtime이다.

현재 Happy-Hunt의 로컬 개발 환경이 Apple Silicon 기반이므로 우선 검토 대상으로 적합하다.

검토 이유:

- Apple Silicon 환경에 적합
- FLUX.2 Klein 4B 실행 가능
- Text-to-Image 지원
- Reference Image / image-conditioned generation 실험 가능
- 현재 모델을 유지하면서 runtime만 교체 가능

따라서 현재 환경에서는 **MFLUX를 1차 후보로 검증한다.**

### 5.2 Hugging Face Diffusers

Diffusers 역시 이미지 생성 모델을 로딩하고 inference를 수행할 수 있는 라이브러리다.

```text
Application
    ↓
Diffusers
    ↓
FLUX.2 Klein 4B
```

MFLUX보다 범용적인 생태계를 제공하기 때문에 향후 Linux/GPU 서버 환경이나 다른 이미지 생성 모델까지 고려할 경우 후보가 될 수 있다.

현재 Happy-Hunt의 로컬 Apple Silicon POC에서는 우선 MFLUX를 먼저 검증한다.

---

## 6. Happy-Hunt에서의 판단

현재 Text-to-Image POC는 `Ollama 0.20.4`에 버전을 고정하면 계속 진행할 수 있다.

하지만 다음 이유 때문에 Ollama를 장기적인 이미지 생성 runtime으로 확정하기 어렵다.

1. Ollama의 이미지 생성 기능 자체가 experimental 기능이었으며 최신 runner에서 제거됐다.
2. Happy-Hunt가 다음 단계에서 검증하려는 Reference Image 기반 generation을 Ollama에서 안정적으로 사용하기 어렵다.

따라서 다음과 같이 정리한다.

> **현재 Text-to-Image POC는 Ollama 0.20.4로 유지할 수 있지만, Reference Image 실험과 향후 안정적인 이미지 생성 경로를 위해 이미지 inference runtime 전환이 필요하다.**

---

## 7. 다음 버전 방향

`v0.6.1`은 텍스트 프롬프트만으로 Style Spec과 Content Prompt를 조정하며 목표 레퍼런스에 접근하는 단계였다.

```text
v0.6.1
Text-only Style / Content Prompt Refinement

FLUX.2 Klein 4B
+
Ollama
+
Text Prompt
```

s1~s8 실험을 통해 텍스트만으로는 목표 레퍼런스의 단순화 수준과 전체 시각 언어를 안정적으로 재현하기 어렵다는 한계를 확인했다.

따라서 다음 버전인 `v0.6.2`부터는 접근 방식을 바꾼다.

```text
v0.6.2
Reference Image 기반 스타일 제어

FLUX.2 Klein 4B
+
MFLUX
+
Reference Image
+
Content Prompt
```

즉 `v0.6.2`는 `v0.6.1`의 또 다른 Style Spec revision이 아니라, **Text-only 방식에서 Reference-guided 방식으로 넘어가는 새 버전**이다.

### v0.6.2 목적

> **Reference Image를 직접 조건으로 제공했을 때, 텍스트-only Style Spec보다 목표 레퍼런스의 시각 언어를 안정적으로 재현할 수 있는가?**

주요 검증 항목:

- 단순화 수준
- 선의 두께와 형태
- flat color 유지
- 불필요한 캐릭터화 감소
- Subject Recognizability
- 아이콘 간 Style Consistency
- 64px Small-size Legibility

---

## 8. 실험 해석 시 주의점

`v0.6.2`에서는 `FLUX.2 Klein 4B` 모델 자체는 유지한다.

```text
v0.6.1

FLUX.2 Klein 4B
+
Ollama
+
Text Prompt
```

```text
v0.6.2

FLUX.2 Klein 4B
+
MFLUX
+
Reference Image
```

따라서 모델 자체를 변경하면서 생기는 변수는 제거할 수 있다.

다만 다음 두 가지가 동시에 바뀐다.

1. Runtime: `Ollama → MFLUX`
2. Style 전달 방식: `Text Style Spec → Reference Image`

따라서 결과가 개선되더라도 모든 차이를 Reference Image 하나의 효과라고 단정할 수는 없다.

`v0.6.2`의 목적은 엄밀한 인과 분리보다 다음 가능성을 우선 검증하는 것이다.

> **현재 모델을 유지한 상태에서 Reference Image 기반 스타일 제어가 실제로 가능한가?**

Reference Image 방식의 가능성이 확인된 이후 필요하다면 runtime 영향과 reference conditioning 영향을 별도 실험으로 분리한다.

---

## 9. 아직 결정하지 않은 것

### Image Generation Runtime

현재 상태:

- 현재 POC runtime: `Ollama 0.20.4`
- 현재 모델: `FLUX.2 Klein 4B`
- Text-to-Image: 사용 가능
- Reference Image / Image Editing: Ollama 경로에서는 안정적으로 사용하기 어려움
- 최신 Ollama 이미지 생성 기능: experimental runner 제거 상태

후보:

#### MFLUX

- Apple Silicon POC 우선 후보
- FLUX.2 Klein 4B 유지 가능
- Reference Image 실험 후보

#### Hugging Face Diffusers

- 범용 inference runtime 후보
- 향후 Linux/GPU 환경까지 고려할 경우 재검토

### 현재 결정

```text
Model
FLUX.2 Klein 4B 유지

Runtime
Ollama를 최종 runtime으로 확정하지 않음

v0.6.2
MFLUX 기반 Reference Image 실험 진행
```

---

## 10. 결론

Ollama에서 이미지 생성 기능이 제거됐다는 것은 `FLUX.2 Klein 4B` 자체를 사용할 수 없다는 의미가 아니다.

문제는 **모델이 아니라 해당 모델을 실행하는 runtime**에 있다.

현재 버전의 Ollama를 고정하면 기존 Text-to-Image POC는 계속할 수 있지만, Happy-Hunt가 다음 단계에서 필요로 하는 Reference Image 기반 스타일 제어와 향후 안정적인 이미지 생성 경로를 고려하면 Ollama에 계속 의존하는 것은 적절하지 않다.

따라서 `v0.6.2`에서는:

> **FLUX.2 Klein 4B는 유지하고, inference runtime을 Ollama에서 MFLUX로 전환하여 Reference Image 기반 스타일 제어 가능성을 검증한다.**

이 방향으로 진행한다.