The 63 audio packs (68 MB) are not stored in this repo.

They are byte-identical to files in the published site repo (https://github.com/Ahmedamr4264847/mozakerty, assets/).
Restore them before building:

    ./scripts/restore-audio.sh ../mozakerty

The mapping is by sha256 in scripts/audio-manifest.json, and the script verifies every file it writes.
