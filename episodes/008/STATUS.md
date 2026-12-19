# EP008 — 진행 상태

시작: 2026-12-08 09:00 (사용자 지정). 제작 순서는 `.claude/skills/yt-pipeline/SKILL.md`의 "2026-12-08 갱신" 표.
이번 편에 새로 넣는 것(효과를 따로 잰다): ① `yt-script` 훅 채점 게이트 ② `yt-package` 제목·썸네일 점검 ③ papercraft 오프닝.

## 사전 준비 (2026-12-08 새벽, 완료)
- [x] 라이선스: yt-* 스킬 MIT(GitHub Jakeschincariol/youtube-agent-skill LICENSE 확인), papercraft MIT(SKILL.md 명시)
- [x] papercraft 실행 환경: `~/.venvs/papercraft`(numpy·Pillow·Playwright, 설치된 Chrome 사용). 1080p 렌더 약 4fps 실측(2초 = 15초)
- [x] HyperFrames 안 papercraft 클립 재생 확인(3초 시험 렌더, workerCount 1) → `collage_kit.write(..., clips=…)` 추가, EP007 출력 바이트 동일 확인
- [x] `scripts/papercraft_clip.py` — 장면 코드만 레포, 라이브러리는 빌드 때 스킬에서 복사
- [x] 목소리 기준 `docs/voice.md`에 12/3 톤 반영, `~/.claude/youtube/voice.md` 심링크(현재 이 워크트리 파일을 가리킴 — 머지 후 메인 체크아웃으로 다시 연결)
- [x] yt-viral 입력: `docs/research/collected_2026-12-08.json`(13채널 515편) → `swipe_2026-12-08.txt`

## 기준선 (지난 편, 같은 도구로 채점)
| 편 | 훅 점수(hookscore) | 제목 점수(title.py) | 지적 |
|---|---|---|---|
| EP003 | 32 WEAK | 80 | 숫자·이름 없음, 모바일에서 뒤가 잘림 |
| EP004 | 33 WEAK | 76 | 〃 |
| EP005 | 34 WEAK | 58 | 63자(데스크톱 60자에서 잘림) |
| EP007 | 41 WEAK | 76 (썸네일 짝 62) | 썸네일이 제목 낱말 반복(gambling, kalshi) |
- 훅 공통 약점: 첫 여섯 단어 안에 "you"가 없음, 시청자가 잃을 것(stakes)이 안 보임. 도구는 규칙 기반 점수라 참고값으로 쓴다.
- 챕터 도구는 EP007 경계 8개 중 7개를 사람이 정한 것과 같게 찾았다 → 7단계에 그대로 쓴다.

## 단계
- [x] 1 주제 — 게이트 1: **A "Why Is My Electric Bill So High?"** 선택(2026-12-15 사용자)
- [x] 2 리서치 — 29행, 15행 원문 대조 ✔(숫자 오류 0, 문구 3곳 수정)
- [x] 3 대본(훅 채점) — 게이트 2 승인(2026-12-15, 길이 그대로): v1 1,032단어(약 6.5~7분), 훅 E 52점(EP007 41 대비 +11)
- [x] 4 제목·썸네일 — "Why Is My Electric Bill So High? The Hidden 9x Charge"(80, 짝 84) + 썸네일 DATA CENTERS
- [x] 4b papercraft 오프닝 스틸 — 게이트 2b 승인(2026-12-17, 2차 스틸)
- [x] 5 음성 — Kokoro am_michael 1.26×, 5분 35초(335.0초), 0.618T=207.0초 = s6_04 "the bigger story is the wires"(207.9초), 배경음악 덕킹 mix.wav
- [x] 6 모션 테스트 → 전체 렌더 — 게이트 3 승인(2026-12-17). 최종 렌더 4회(빈 화면 5곳·넘친 도장 2개·잘린 띠 1개를 렌더 후에 발견해 다시 렌더 — 다음 편은 첫 렌더 전에 46숏 전부 스냅샷)
- [x] 7 챕터·설명 — 대본 장 경계 9개(도구가 8개 일치), 설명란·태그 07_upload.md, 자막 116조각
- [x] 8 숏폼 — 3편(29·30·42초), 화면 위 첫 문구 훅 48·40·44
- [x] 9 업로드 — 게이트 4 승인, 2026-12-19 롱폼+숏폼 3편 전체 공개
- [ ] 10 측정(48시간·7일 리텐션)
- [ ] 11 맞춤 썸네일 — 2027-01 전화 인증 후 EP008_thumb.jpg 업로드(07_upload.md 참고)
