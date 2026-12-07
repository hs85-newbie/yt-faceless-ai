"""papercraft 스킬로 오프닝 클립을 렌더한다 — 우리 장면 코드만 레포에, 라이브러리는 스킬 폴더에서 빌드 때 복사.

사용: ~/.venvs/papercraft/bin/python scripts/papercraft_clip.py NNN [shot ...]
  shot 기본값: opener:timeline=8,30  (8초, 30fps — 스킬 capture.py 문법 그대로)
입력: episodes/NNN/papercraft/scene.js (+ 있으면 index.html). 없으면 스킬 템플릿 index.html을 쓴다.
출력: output/NNN/03_work/papercraft/frames/<shot>.mp4 → collage_kit.write(..., clips=[(경로, 시작, 길이)])
WHY: papercraft 라이브러리(MIT)는 남의 코드라 퍼블릭 레포에 복사해 두지 않는다. 렌더 1080p 약 4fps(2026-12-08 실측).
"""
import shutil, subprocess, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
SKILL = Path.home() / ".claude/skills/papercraft"
TPL = SKILL / "assets/templates/popup-3d"


def build(ep):
    """output/NNN/03_work/papercraft/ 에 렌더 가능한 프로젝트 폴더를 만든다."""
    src, out = R / f"episodes/{ep}/papercraft", R / f"output/{ep}/03_work/papercraft"
    if not (src / "scene.js").exists():
        sys.exit(f"없음: {src / 'scene.js'} — 스킬 템플릿 scene.js를 복사해 이 편 장면으로 고쳐 쓴다")
    out.mkdir(parents=True, exist_ok=True)
    for d in ("lib", "examples"):
        shutil.copytree(SKILL / "assets" / d, out / d, dirs_exist_ok=True)
    shutil.copy(SKILL / "assets/lights.json", out / "lights.json")
    shutil.copy(TPL / "harness.js", out / "harness.js")
    for f in src.iterdir():
        if f.is_file(): shutil.copy(f, out / f.name)
    if not (src / "index.html").exists():   # 템플릿 import map은 ../../ 기준 → 이 폴더 기준으로
        (out / "index.html").write_text((TPL / "index.html").read_text().replace('"papercraft/": "../../"', '"papercraft/": "./"'))
    return out


if __name__ == "__main__":
    ep, shots = sys.argv[1], sys.argv[2:] or ["opener:timeline=8,30"]
    proj = build(ep)
    subprocess.run([sys.executable, str(SKILL / "scripts/capture.py"), str(proj), *shots, "--size", "1080p"], check=True)
    print("→", proj / "frames")
