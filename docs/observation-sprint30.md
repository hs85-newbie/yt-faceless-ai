# 스프린트 #30 — 14일 관찰 기록

- 관찰 기간: 2026-11-25(EP005 공개) ~ 2026-12-09
- 계속 조건(하나라도 넘으면 계속): 숏폼 최고 조회수 ≥ 1,000 / 롱폼 노출 클릭률 ≥ 3% / 구독자 ≥ 50
- 못 넘으면: 주제를 바꾸고 채널은 지우지 않고 비공개로 돌린다
- 출처: YouTube 스튜디오(대시보드·콘텐츠 목록·채널 통계). 채널 통계는 이틀가량 늦게 집계된다

## 2026-11-30 (5일째)

| 기준 | 지금 | 목표 | 판정 |
|---|---|---|---|
| 숏폼 최고 조회수 | 130 (EP002 2편 "The Ones Who Get Hired Start at $87,000") | 1,000 | 미달 (13%) |
| 롱폼 노출 클릭률 | 1.5% (노출 411회, 지난 28일, 11/1~11/28 집계) | 3% | 미달 |
| 구독자 | 0 (대시보드 "현재 구독자 수") | 50 | 미달 |

채널 전체(지난 28일): 조회수 600, 시청 시간 1.0시간.

### 숏폼 15편 조회수

| 편 | 1편 | 2편 | 3편 | 합계 |
|---|---|---|---|---|
| EP001 (11/22) | 2 | 10 | 7 | 19 |
| EP002 (11/21) | 66 | 130 | 32 | 228 |
| EP003 (11/23) | 46 | 2 | 21 | 69 |
| EP004 (11/25) | 53 | 53 | 76 | 182 |
| EP005 (11/25) | 40 | 25 | 12 | 77 |

- 숏폼 지난 28일: 조회수 577, 유효 조회수 62, 계속 시청 9.6% / 이탈 90.4%.
- 숏폼 유입: Shorts 피드 81.5%, YouTube 검색 14.6%.
- 최신 숏폼(EP005 3편) 평균 조회율 58.1%, 첫 4일 채널 내 조회수 순위 7/10.

### 롱폼 5편 조회수

| 편 | 공개일 | 조회수 |
|---|---|---|
| EP001 Is AI Taking Entry-Level Jobs? | 11/6 | 5 |
| EP002 Is Computer Science Still Worth It? | 11/19 | 6 |
| EP003 Is College Still Worth It With AI? | 11/23 | 3 |
| EP004 Which College Majors Are AI-Proof? (v2) | 11/25 | 8 |
| EP005 Is Trade School Better Than College Now? | 11/25 | 4 |

- 롱폼 지난 28일: 조회수 23, 평균 시청 1:38.
- 롱폼 유입: YouTube 검색 34.8%, 추천 동영상 26.1%, 직접·알 수 없음 21.7%.

### 읽은 것 (판단은 사용자 몫)
- 세 기준 모두 목표의 절반에도 못 미친다. 가장 가까운 건 숏폼 최고 조회수(13%)다.
- 숏폼은 피드 노출로 조회가 나지만, 90%가 넘게 넘겨 버린다(이탈 90.4%).
- 롱폼은 노출 411회에 클릭 1.5%다. 썸네일을 자동 생성 그대로 두면 클릭률이 낮을 수 있다. EP003~EP005의 썸네일 프레임은 아직 지정하지 않았다(사용자 작업).
- 구독자는 0이다. 숏폼 끝의 "다음 편" 예고 외에 구독을 권하는 장치는 없다.
- 남은 9일 동안 위 숫자가 크게 바뀔지는 아직 알 수 없다.

## 실험: 숏폼 첫 1초 바꾸기 (2026-11-30 공개)

- 왜: 숏폼 피드에서 90.4%가 넘겨 버린다(계속 시청 9.6%). 넘기지 않은 사람은 끝까지 꽤 본다(최신 숏폼 평균 조회율 58.1%) → 문제는 입구
- 바꾼 것: 첫 34프레임(1.13초)만. 숫자 하나를 화면 가득 + 아래 한 줄. 0프레임부터 최종 크기로 정지(움직임은 1.13초 뒤 장면 전환)
- 그대로 둔 것: 구간·영상·자막·다음 편 예고·제목·설명 — 원본과 같아서 첫 1초 효과만 비교된다
- 만든 곳: `scripts/shorts.py`의 `slam` 옵션, 각 편 `shorts.json`의 `…b` 항목

| 원본 | 원본 조회수(11/30) | 실험판 | 첫 화면 |
|---|---|---|---|
| EP002 2편 | 130 | https://youtube.com/shorts/OsuUt9lf4sY | $87,000 / WHAT CS GRADS WHO GET HIRED START AT |
| EP004 3편 | 76 | https://youtube.com/shorts/ApOIR-bFeuI | −11% / EMPLOYMENT IN THE MOST AI-EXPOSED JOBS |
| EP005 1편 | 40 | https://youtube.com/shorts/DE5NgOFymNI | $1,062 / A WEEK: SOME COLLEGE, NO DEGREE |
| EP004 1편 | 53 | https://youtube.com/shorts/aTNO_60ScMk | 0.7% / UNEMPLOYED: SPECIAL EDUCATION GRADS |
| EP004 2편 | 53 | https://youtube.com/shorts/iaiGKXjxBoc | $70,000+ / STARTING PAY, LOW-UNEMPLOYMENT MAJORS |
| EP005 2편 | 25 | https://youtube.com/shorts/1bMw2hEaaX4 | $98,100 / DENTAL HYGIENISTS, ASSOCIATE DEGREE |
| EP005 3편 | 12 | https://youtube.com/shorts/P8Z6QQTzPqM | −4% / OFFICE & ADMIN JOBS BY 2035 |

- 아래 4편은 같은 날(11/30) 사용자 지시("에피 4-5도 동일하게")로 추가. EP004·EP005는 숏폼 6편 모두 원본-실험판 쌍이 생겼다

- 비교 지표: 편별 "계속 시청함" 비율(원본 vs 실험판). 같은 공개 후 일수끼리 비교한다
- 위험: 같은 구간을 다시 올린 것이라 유튜브가 중복으로 보고 노출을 줄일 수 있다(미확인)

### 실험 중간 결과 — 2026-11-30 22:15 (실험판 공개 약 21시간 뒤)

출처: 스튜디오 동영상별 분석 "시청자 참여도 · 게시 이후"(계속 시청함 = 피드에서 넘기지 않은 비율). 조회수는 분석 화면 기준.

| 원본 | 원본 계속 시청 (조회수, 공개 후) | 실험판 계속 시청 (조회수, 공개 후 ~21시간) |
|---|---|---|
| EP002 2편 | 11.5% (130, 9일) | 6.8% (112) |
| EP004 1편 | 5.2% (53, 5일) | 2.7% (109) |
| EP004 2편 | 5.2% (53, 5일) | 0.0% (81) |
| EP004 3편 | 9.3% (76, 5일) | 3.8% (45) |
| EP005 1편 | 4.4% (40, 5일) | 6.2% (77) |
| EP005 2편 | 21.7% (25, 5일) | 1.4% (64) |
| EP005 3편 | 25.0% (12, 5일) | 0.0% (12) |

- 7쌍 중 6쌍에서 실험판의 계속 시청 비율이 원본보다 낮다. 높은 건 EP005 1편 하나(4.4% → 6.2%).
- 조회수는 실험판이 하루 만에 원본 5~9일치에 가깝거나 넘는다. 피드 노출은 많이 받았지만 더 많이 넘겨졌다.
- 아직 결론이 아니다: 실험판은 하루치, 원본은 5~9일치라 공개 후 같은 기간끼리 비교한 게 아니다. 새로 올린 숏폼은 처음에 넓게 뿌려져 넘김 비율이 높을 수 있다(미확인). 조회 수십 건이라 한두 명에 퍼센트가 크게 흔들린다(EP005 3편 원본 25% = 12회 중 3회).
- 다음 비교: 실험판도 공개 5일째(12/5)에 다시 보고, 원본의 5일째 값과 맞춘다(원본 5일째 = 위 EP004·EP005 값).

## 변경: 롱폼 제목을 실제 검색 질문으로 (2026-12-03)

근거: 유튜브 자동완성(미국·영어)에 실제로 뜨는 질문 — "is college worth it in 2026", "is computer science worth it 2026", "which jobs are safe from ai", "is trade school worth it". 설명란·썸네일은 그대로, 제목만 바꿨다. 되돌리려면 아래 이전 제목으로 다시 저장.

| 영상 | 이전 제목 | 새 제목 |
|---|---|---|
| EP002 u5BlSFFWP2c | Is Computer Science Still Worth It? What the Job Data Says | Is Computer Science Worth It in 2026? What the Job Data Says |
| EP003 QYcN9KHF8VI | Is College Still Worth It With AI? What the Job Data Says | Is College Worth It in 2026? What the Job Data Says |
| EP004 2WDdW_244BA | Which College Majors Are AI-Proof? What the Job Data Says | Which Jobs Are Safe From AI? What the Data Says About College Majors |
| EP005 hI7igGAItU0 | Is Trade School Better Than College Now? What the Job Data Says | Is Trade School Worth It? Trade School vs College in 2026 |

- 비교 지표: 영상별 "YouTube 검색" 유입 조회수와 노출 클릭률, 바꾸기 전 7일 vs 바꾼 뒤 7일.
- EP005 썸네일은 아직 자동 생성 프레임(견습 막대)이다 — 0:30~0:32 제목 장면 지정 필요(사용자).
