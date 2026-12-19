"""Concept A (Hanyang winter night) — build and render the still.

사용: ~/.venvs/papercraft/bin/python concepts/history/a-hanyang/render.py [shot ...]
  shot 기본값: still (= capture.py의 overview, 1920x1080)
출력: output/concepts/history/a-hanyang/build/frames/*.png, 최종본 output/concepts/history/a-hanyang/hanyang-winter-night.png
WHY: papercraft 스킬 라이브러리(MIT)는 퍼블릭 레포에 복사하지 않는다. 렌더할 때만 output/ 아래로 복사한다.
"""
import shutil, subprocess, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
R = HERE.parents[2]
OUT = R / "output/concepts/history/a-hanyang"
SKILL = Path.home() / ".claude/skills/papercraft"
TPL = SKILL / "assets/templates/popup-3d"


def build():
    proj = OUT / "build"
    proj.mkdir(parents=True, exist_ok=True)
    shutil.copytree(SKILL / "assets/lib", proj / "lib", dirs_exist_ok=True)
    shutil.copy(SKILL / "assets/lights.json", proj / "lights.json")
    shutil.copy(TPL / "harness.js", proj / "harness.js")
    shutil.copy(HERE / "scene.js", proj / "scene.js")
    (proj / "index.html").write_text((TPL / "index.html").read_text().replace('"papercraft/": "../../"', '"papercraft/": "./"'))
    return proj


if __name__ == "__main__":
    shots = sys.argv[1:] or ["still:overview"]
    proj, t0 = build(), time.time()
    subprocess.run([sys.executable, str(SKILL / "scripts/capture.py"), str(proj), *shots, "--size", "1080p"], check=True)
    print(f"render {time.time() - t0:.1f}s →", proj / "frames")
    still = proj / "frames/still.png"
    if still.exists():
        shutil.copy(still, OUT / "hanyang-winter-night.png")
        print("→", OUT / "hanyang-winter-night.png")
