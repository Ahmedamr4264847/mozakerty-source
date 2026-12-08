#!/usr/bin/env bash
# Restores the 63 audio packs into src/audio/packs/ from the published site repo,
# so the source repo does not carry a second copy of the 68 MB of audio.
# Each file is copied from assets/ by the sha256 recorded in audio-manifest.json.
#
#   ./scripts/restore-audio.sh ../mozakerty
#
set -euo pipefail
SITE="${1:-../mozakerty}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
DEST="$ROOT/src/audio/packs"
[ -d "$SITE/assets" ] || { echo "no assets/ in $SITE"; exit 1; }
mkdir -p "$DEST"
python3 - "$SITE" "$DEST" "$HERE/audio-manifest.json" <<'PY'
import hashlib, json, os, shutil, sys
site, dest, man_path = sys.argv[1], sys.argv[2], sys.argv[3]
man = json.load(open(man_path))['packs']
assets = os.path.join(site, 'assets')
by_hash = {}
for f in os.listdir(assets):
    p = os.path.join(assets, f)
    if os.path.isfile(p):
        by_hash.setdefault(hashlib.sha256(open(p, 'rb').read()).hexdigest(), p)
ok = bad = 0
for name, info in sorted(man.items()):
    src = by_hash.get(info['sha256']) or os.path.join(assets, info['site_asset'] or '')
    if not os.path.isfile(src):
        print('MISSING', name); bad += 1; continue
    shutil.copyfile(src, os.path.join(dest, name))
    got = hashlib.sha256(open(os.path.join(dest, name), 'rb').read()).hexdigest()
    if got != info['sha256']:
        print('HASH MISMATCH', name); bad += 1
    else:
        ok += 1
print(f'restored {ok} packs, {bad} problems')
sys.exit(1 if bad else 0)
PY
