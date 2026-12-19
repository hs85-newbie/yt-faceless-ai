# 콘셉트 A — 한양의 겨울밤 (1790년대)

역사 수면 채널 후보의 판단용 정지 화면 1장이다. 에피소드가 아니다. 종이 디오라마 스타일이고, 이미지 생성 없이 코드로만 만들었다.

## 렌더

```
~/.venvs/papercraft/bin/python concepts/history/a-hanyang/render.py
```

- 결과: `output/concepts/history/a-hanyang/hanyang-winter-night.png` (1920x1080)
- 그림자 점검용 달빛 단독 프레임: `render.py still:overview key` → `output/concepts/history/a-hanyang/build/frames/key.png`
- 렌더할 때 papercraft 스킬(`~/.claude/skills/papercraft`)의 `lib/`와 `harness.js`를 `output/.../build/`로 복사한다. 스킬 코드는 이 레포에 두지 않는다.
- 이 폴더의 파일: `scene.js`(장면 전체. 맨 위 주석이 PAPER SPEC), `render.py`(빌드와 캡처)
