#!/usr/bin/env bash
# Export the committed site at HEAD into an empty folder and check that it is complete.
# Nothing is committed or pushed here; publish_pages.sh does that.
set -euo pipefail

target_root=${1:?Usage: bash scripts/sync_pages.sh path-to-an-empty-folder}
site_roots=(index.html app.js styles.css sec6-benchmarks.js data assets)
mkdir -p -- "$target_root"
target_root=$(cd -- "$target_root" && pwd -P)
cd "$(git rev-parse --show-toplevel)"
if [[ -n $(ls -A "$target_root") ]]; then
  echo "$target_root must be empty." >&2
  exit 1
fi

# Every file under the site roots must be of a cleared type. An unknown type stops the release:
# skipping it silently would publish a broken page.
blocked=0
while IFS= read -r -d '' entry; do
  mode=${entry%% *}
  path=${entry#*$'\t'}
  case "$path" in
    index.html|app.js|styles.css|sec6-benchmarks.js) ;;
    data/*.json|data/*.js) ;;
    assets/fonts/*.woff2|assets/fonts/*OFL*.txt|assets/vendor/*/LICENSE) ;;
    assets/*.css|assets/*.js|assets/*.json) ;;
    assets/*.webp|assets/*.png|assets/*.jpg|assets/*.jpeg|assets/*.gif|assets/*.svg|assets/*.mp4) ;;
    *) echo "Not cleared for publication: $path" >&2; blocked=1 ;;
  esac
  if [[ "$mode" != 100644 && "$mode" != 100755 ]] || [[ ! "$path" =~ ^[a-zA-Z0-9_./-]+$ ]]; then
    echo "Only regular files with plain names may be published: $path" >&2
    blocked=1
  fi
done < <(git ls-tree -r -z HEAD -- "${site_roots[@]}")
[[ $blocked == 0 ]] || exit 1

git archive HEAD -- "${site_roots[@]}" | tar -x -C "$target_root"
# Serve the files as they are; without this GitHub Pages runs them through Jekyll.
touch "$target_root/.nojekyll"

python3 - "$target_root" <<'PY'
"""Fail if a page, stylesheet or script names a local file that is not in the copy (names are case-sensitive on Pages)."""
import os, re, sys
root = sys.argv[1]
files = {os.path.relpath(os.path.join(d, f), root) for d, _, names in os.walk(root) for f in names}
ext = r'(?:css|js|json|webp|png|jpe?g|gif|svg|mp4|woff2)'
missing = set()
def check(source, ref, base):
    path = os.path.normpath(os.path.join(base, re.split(r'[?#]', ref)[0]))
    if path not in files:
        missing.add(f'{source}: {ref}')
for name in files:
    if 'vendor/' in name or not name.endswith(('.html', '.css', '.js', '.json')):
        continue
    text = open(os.path.join(root, name), encoding='utf-8').read()
    here = os.path.dirname(name)
    if name.endswith('.html'):
        for ref in re.findall(rf'(?:src|href|data-lightbox|poster)="(?!https?:|//|data:|#|mailto:)([^"$]+\.{ext}(?:\?[^"]*)?)"', text):
            check(name, ref, here)
    if name.endswith('.css'):
        for ref in re.findall(rf'url\(["\']?(?!https?:|data:|#)([^"\')]+\.{ext}(?:\?[^"\')]*)?)', text):
            check(name, ref, here)
    # Paths written from the site root, wherever they appear.
    for ref in re.findall(rf'(?<![\w./-])((?:assets|data)/[\w./-]+\.{ext})\b', text):
        check(name, ref, '')
if missing:
    print('Missing from the public copy:', *sorted(missing), sep='\n  ', file=sys.stderr)
    sys.exit(1)
print(f'{len(files)} files ready; every local reference resolves.')
PY
