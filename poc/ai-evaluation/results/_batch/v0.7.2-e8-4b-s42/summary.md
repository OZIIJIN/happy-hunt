# Batch v0.7.2-e8-4b-s42

- 생성: 2026-12-30T02:58:13.644Z (자동 생성 — 채택 판단은 개발자가 한다)
- Baseline: v0.7.2-a-zimage-40
- 후보: v0.7.2-e8-4b-nolora-s42, v0.7.2-e8-4b-ck110-s42, v0.7.2-e8-4b-ck330-s42, v0.7.2-e8-4b-ck550-s42

## 후보별 결과

| 후보 | 판정 | Improved / Same / Regressed | JSON Success | Rule Violation | report |
|---|---|---|---|---|---|
| v0.7.2-e8-4b-nolora-s42 | 실패: /Users/seoyejin/Documents/happy-hunt/poc/ai-evaluation/results/v0.7.2-e8-4b-nolora-s42/raw-results.json이 이미 있다. 평가만 다시 하려면 --skip-run, 모델을 다시 돌려 덮어쓰려면 --force. | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | PASS | 0 / 8 / 0 | 100.0% | 0.0% | [report](../../v0.7.2-e8-4b-ck110-s42/report.md) |
| v0.7.2-e8-4b-ck330-s42 | PASS | 0 / 8 / 0 | 100.0% | 0.0% | [report](../../v0.7.2-e8-4b-ck330-s42/report.md) |
| v0.7.2-e8-4b-ck550-s42 | PASS | 0 / 8 / 0 | 100.0% | 0.0% | [report](../../v0.7.2-e8-4b-ck550-s42/report.md) |

## 비교 그리드

| 버전 | 딸기 케이크 (FOOD) | 책 (OBJECT) | 강아지 (ANIMAL) | 노을 (NATURE) | 수영 (ACTIVITY) | 김치찌개 (FOOD) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-001.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-001.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-002.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-002.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-003.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-003.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-004.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-004.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-005.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-005.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-006.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-006.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | <img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-003.png" width="120"><br><img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-003.png" width="64"> | — | — | <img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-006.png" width="120"><br><img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-006.png" width="64"> |
| v0.7.2-e8-4b-ck110-s42 | — | — | <img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-003.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-003.png" width="64"> | — | — | <img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-006.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-006.png" width="64"> |
| v0.7.2-e8-4b-ck330-s42 | — | — | <img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-003.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-003.png" width="64"> | — | — | <img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-006.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-006.png" width="64"> |
| v0.7.2-e8-4b-ck550-s42 | — | — | <img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-003.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-003.png" width="64"> | — | — | <img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-006.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-006.png" width="64"> |

| 버전 | 초코 아이스크림 (FOOD) | 팥빙수 (FOOD) | 크림 파스타 (FOOD) | 생일 케이크 (FOOD) | 꽃다발 (OBJECT) | 보름달 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-007.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-007.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-008.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-008.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-009.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-009.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-010.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-010.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-011.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-011.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-012.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-012.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | — | — | — | — | — | — |

| 버전 | 초승달 (NATURE) | 단풍 (NATURE) | 새싹 (NATURE) | 고드름 (NATURE) | 군고구마 (FOOD) | 일출 (NATURE) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-013.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-013.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-014.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-014.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-015.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-015.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-016.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-016.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-017.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-017.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-018.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-018.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | <img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-013.png" width="120"><br><img src="../../v0.7.2-e8-4b-nolora-s42/canary/icon-013.png" width="64"> | — | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | — | — | — | — | — | — |

| 버전 | 무지개 (NATURE) | 첫눈 (NATURE) | 별똥별 (NATURE) | 소나기 (NATURE) | 은하수 (NATURE) | 요가 (ACTIVITY) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-019.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-019.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-020.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-020.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-021.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-021.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-022.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-022.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-023.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-023.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-024.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-024.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | — | — | — | — | — | — |

| 버전 | 자전거 타기 (ACTIVITY) | 낚시 (ACTIVITY) | 볼링 (ACTIVITY) | 그림 그리기 (ACTIVITY) | 스키 (ACTIVITY) | 카페 (PLACE) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-025.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-025.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-026.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-026.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-027.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-027.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-028.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-028.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-029.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-029.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-030.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-030.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | — | — | — | — | — | — |

| 버전 | 바다 (PLACE) | 놀이공원 (PLACE) | 도서관 (PLACE) | 영화관 (PLACE) | 고양이 (ANIMAL) | 햄스터 (ANIMAL) |
|---|---|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-031.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-031.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-032.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-032.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-033.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-033.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-034.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-034.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-035.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-035.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-036.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-036.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | — | — | — | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | — | — | — | — | — | — |

| 버전 | 우산 (OBJECT) | 운동화 (OBJECT) | 커피 (FOOD) | 사과 (FOOD) |
|---|---|---|---|---|
| v0.7.2-a-zimage-40 (baseline) | <img src="../../v0.7.2-a-zimage-40/canary/icon-037.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-037.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-038.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-038.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-039.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-039.png" width="64"> | <img src="../../v0.7.2-a-zimage-40/canary/icon-040.png" width="120"><br><img src="../../v0.7.2-a-zimage-40/canary/icon-040.png" width="64"> |
| v0.7.2-e8-4b-nolora-s42 | — | — | — | — |
| v0.7.2-e8-4b-ck110-s42 | <img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-037.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck110-s42/canary/icon-037.png" width="64"> | — | — | — |
| v0.7.2-e8-4b-ck330-s42 | <img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-037.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck330-s42/canary/icon-037.png" width="64"> | — | — | — |
| v0.7.2-e8-4b-ck550-s42 | <img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-037.png" width="120"><br><img src="../../v0.7.2-e8-4b-ck550-s42/canary/icon-037.png" width="64"> | — | — | — |

## 개발자 판단

- 채택 후보: 
- 이유: 
