#!/usr/bin/env python3
"""Assembles the single-file standalone site from a built site directory.

A built site directory is what the hosted File build produces: index.html that
links main.css and main.js, a main.js module, a main.css, and assets/ with the
hashed audio packs and fonts.

    python3 scripts/make-standalone.py --site ../built --out ../standalone

The result is one index.html with the CSS inlined in <style>, the app inlined in
<script type="module">, the small runtime shim kept as a plain <script> before
it, and assets/ copied next to it as relative files. That is exactly the layout
of the published site repo, so the same script reproduces it byte for byte.
"""
import argparse, os, re, shutil, sys

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site', required=True, help='built site dir (index.html + main.js + main.css + assets/)')
    ap.add_argument('--out', required=True, help='output dir for the standalone')
    ap.add_argument('--readme', default=None, help='optional README.txt to copy next to index.html')
    ap.add_argument('--shim', default=None, help='runtime shim script (default: shim.js next to this script)')
    a = ap.parse_args()

    idx = open(os.path.join(a.site, 'index.html'), encoding='utf-8').read()
    css = open(os.path.join(a.site, 'main.css'), encoding='utf-8').read()
    js = open(os.path.join(a.site, 'main.js'), encoding='utf-8').read()

    shim_path = a.shim or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shim.js')
    if os.path.isfile(shim_path):
        shim = open(shim_path, encoding='utf-8').read()
    else:
        m = re.search(r'<div id="root"></div>\s*<script>(.*?)</script>', idx, re.S)
        if not m:
            sys.exit('no shim.js and no runtime shim in the built index.html')
        shim = m.group(1)

    html = ('<!doctype html><html><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>كلمات أكسفورد</title><style>\n' + css + '\n</style></head><body>'
            '<div id="root"></div><script>' + shim + '</script>\n'
            '<script type="module">\n' + js + '\n</script></body></html>')

    os.makedirs(a.out, exist_ok=True)
    open(os.path.join(a.out, 'index.html'), 'w', encoding='utf-8').write(html)

    src_assets = os.path.join(a.site, 'assets')
    dst_assets = os.path.join(a.out, 'assets')
    if os.path.isdir(src_assets):
        shutil.rmtree(dst_assets, ignore_errors=True)
        shutil.copytree(src_assets, dst_assets)
    if a.readme and os.path.isfile(a.readme):
        shutil.copyfile(a.readme, os.path.join(a.out, 'README.txt'))
    print('wrote', os.path.join(a.out, 'index.html'), len(html.encode()), 'bytes')

if __name__ == '__main__':
    main()
