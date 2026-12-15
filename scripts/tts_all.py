"""lines.json → 줄별 wav (Kokoro, npx hyperframes tts). 이미 있는 wav는 건너뛴다(중단 후 재실행 가능).
사용: HYPERFRAMES_PYTHON=$HOME/lemo-opuscar/.venv/bin/python python3 -I scripts/tts_all.py output/NNN/02_raw/voice_v1
WHY: EP003~007은 같은 일회용 스크립트를 output/ 폴더마다 복사해 썼다(커밋 안 됨) → 여기로 올림(2026-12-15).
"""
import json, subprocess, sys
from pathlib import Path

d = Path(sys.argv[1])
for l in json.loads((d / "lines.json").read_text()):
    out = d / f"{l['id']}.wav"
    if out.exists():
        continue
    r = subprocess.run(["npx", "hyperframes", "tts", l["text"], "-v", l["voice"], "-s", str(l["speed"]), "-o", str(out)], capture_output=True, text=True)
    if r.returncode:
        sys.exit(f"{l['id']} 실패: {r.stderr[-500:]}")
    print(l["id"], "ok", flush=True)
