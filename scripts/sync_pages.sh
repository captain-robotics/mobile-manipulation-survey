#!/usr/bin/env bash
set -euo pipefail

destination=${1:?Usage: bash scripts/sync_pages.sh path-to-pages-checkout}
site_dir=mobile-manipulation-survey
public_root=$(cd -- "$(git -C "$destination" rev-parse --show-toplevel)" && pwd -P)
target_root="$public_root/$site_dir"

if [[ -n $(git -C "$public_root" status --porcelain) ]]; then
  echo 'The public Pages checkout must be clean.' >&2
  exit 1
fi

base=$(git -C "$public_root" log -1 --grep='^Survey-source: ' \
  --format='%(trailers:key=Survey-source,valueonly)' -- "$site_dir")
if [[ -z "$base" ]]; then
  # The first release in a new Pages repository needs the complete site.
  base=$(git hash-object -t tree --stdin </dev/null)
elif [[ ! "$base" =~ ^[0-9a-f]{40}$ ]] || ! git merge-base --is-ancestor "$base" HEAD; then
  echo 'The previously published revision is not an ancestor of this source checkout.' >&2
  exit 1
fi

changed=()
while IFS= read -r -d '' file; do
  changed+=("$file")
done < <(git diff --no-renames --name-only -z "$base" HEAD -- index.html app.js styles.css data assets)
for path in ${changed[@]+"${changed[@]}"}; do
  case "$path" in
    index.html|app.js|styles.css|data/papers.json|data/tables.json|data/timeline-nodes.json) ;;
    assets/figs/*.webp|assets/figs/*.png|assets/figs/*.jpg|assets/figs/*.jpeg|assets/figs/*.gif|assets/figs/*.svg) ;;
    assets/fonts/*.woff2|assets/fonts/*OFL*.txt|assets/morphi-*.webp|assets/morphi-favicon.png) ;;
    *) continue ;;
  esac

  target="$target_root/$path"
  if [[ ! "$path" =~ ^[a-zA-Z0-9_./-]+$ || -L "$target" || $(python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$target") != "$target" ]]; then
    echo "Unsafe publication path: $path" >&2
    exit 1
  fi

  previous=$(git rev-parse --verify "$base:$path" 2>/dev/null || true)
  next=$(git rev-parse --verify "HEAD:$path" 2>/dev/null || true)
  deployed=$(git -C "$public_root" rev-parse --verify "HEAD:$site_dir/$path" 2>/dev/null || true)
  if [[ "$next" == "$deployed" ]]; then
    continue
  fi
  if [[ "$previous" != "$deployed" ]]; then
    echo "The public copy changed independently: $path. Reconcile it before publishing." >&2
    exit 1
  fi

  if [[ -z "$next" ]]; then
    git -C "$public_root" rm -- "$site_dir/$path"
  else
    mode=$(git ls-tree HEAD -- "$path" | cut -d ' ' -f 1)
    if [[ "$mode" != 100644 && "$mode" != 100755 ]]; then
      echo "Only regular files may be published: $path" >&2
      exit 1
    fi
    mkdir -p -- "$(dirname "$target")"
    git cat-file blob "$next" > "$target"
    git -C "$public_root" add -- "$site_dir/$path"
  fi
done
