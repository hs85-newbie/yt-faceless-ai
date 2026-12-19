# c-truce — 1914 크리스마스 휴전 컨셉 스틸

수면용 역사 채널 후보의 피치용 한 장(1920x1080)이다. 에피소드가 아니다. papercraft 스킬(MIT)의 harness 위에 `scene.js` 하나로 만든다. 스킬 라이브러리는 퍼블릭 레포에 복사하지 않고, 렌더할 때만 `output/` 아래 빌드 폴더로 복사한다.

## 렌더

레포 루트(`ep001` 워크트리)에서 실행한다.

```sh
S=~/.claude/skills/papercraft; T=$S/assets/templates/popup-3d
B=output/concepts/history/c-truce/build
mkdir -p $B && cp -R $S/assets/lib $B/ && cp $S/assets/lights.json $T/harness.js $B/
sed 's#"papercraft/": "../../"#"papercraft/": "./"#' $T/index.html > $B/index.html
cp concepts/history/c-truce/scene.js $B/
~/.venvs/papercraft/bin/python $S/scripts/capture.py $B overview key --size 1080p
```

결과는 `$B/frames/overview.png`(스틸)와 `$B/frames/key.png`(달빛만 켠 그림자 점검용)에 나온다. 빌드는 약 4.5초, 스틸 한 장은 약 8초 걸린다(2026-12-19 실측). three.js는 CDN에서 받으므로 네트워크가 필요하다.
