"""timing.json + kit + scenes -> HyperFrames project. Usage: make.py <work dir> (run voice.py first)"""
import json, shutil, sys
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parent; C = HERE.parent; ROOT = C.parent; work = Path(sys.argv[1])
tm = json.loads((work / "timing.json").read_text())
html = (HERE / "index.html").read_text().replace("{{DURATION}}", f"{tm['total']:.2f}").replace("{{TIMING}}", json.dumps(tm, ensure_ascii=False))
(work / "index.html").write_text(html)
for f in (C / "kit.js", C / "rig.js", HERE / "scenes.js", ROOT / "variant-b/reel/vendor/gsap.min.js"): shutil.copy(f, work)
shutil.copytree(ROOT / "variant-b/fonts", work / "fonts", dirs_exist_ok=True)
if not (work / "grain.png").exists():
    from PIL import Image
    n = np.random.default_rng(3).integers(0, 255, (960, 540), dtype=np.uint8); a = np.zeros((960, 540, 4), np.uint8); a[..., 0], a[..., 1], a[..., 2] = 64, 46, 30; a[..., 3] = n
    Image.fromarray(a).resize((1080, 1920)).save(work / "grain.png")
(work / "meta.json").write_text('{"id":"reel","name":"reel"}')
(work / "hyperframes.json").write_text(json.dumps({"$schema": "https://hyperframes.heygen.com/schema/hyperframes.json", "paths": {"blocks": "compositions", "components": "compositions/components", "assets": "assets"}}))
