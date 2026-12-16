#!/usr/bin/env bash
# Проверяем сборку обособленно, чтобы не перезаписывать работу в полосе.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git diff --check main...HEAD
for js in assets/v3/*.js; do node --check "$js"; done
PYTHONUTF8=1 python - <<'PY'
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

pages = ('index.html', 'kk/index.html', 'en/index.html')
with tempfile.TemporaryDirectory(prefix='oku-site-') as folder:
    root = Path(folder)
    shutil.copytree('tools/i18n', root / 'tools/i18n')
    for name in (*pages, 'assets/v3/style.css'):
        dest = root / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(name, dest)
    subprocess.run([sys.executable, 'tools/i18n/build.py'], cwd=root, check=True)
    stale = [p for p in pages if Path(p).read_text(encoding='utf-8') != (root / p).read_text(encoding='utf-8')]
    if stale:
        sys.exit('Run python tools/i18n/build.py and commit: ' + ', '.join(stale))
print('Site check OK: JS, ru, kk, en')
PY
