#!/usr/bin/env bash
# Run from Git Bash, macOS or Linux. Uses the caller's own GitHub access.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
source_url=https://github.com/captain-robotics/mobile-manipulation-survey.git
pages_url=https://github.com/captain-robotics/captain-robotics.github.io.git
site=mobile-manipulation-survey
if [[ $(git remote get-url origin) != "$source_url" || $(git branch --show-current) != main || -n $(git status --porcelain) ]]; then
  echo 'Run from a clean main checkout of captain-robotics/mobile-manipulation-survey.' >&2
  exit 1
fi
revision=$(git rev-parse HEAD)
if [[ $(git ls-remote --exit-code origin refs/heads/main | cut -f1) != "$revision" ]]; then
  echo 'Local HEAD must match origin/main before publishing.' >&2
  exit 1
fi

# Keep the public checkout out of the private source tree.
pages=$(git rev-parse --absolute-git-dir)/survey-pages
if [[ ! -e "$pages" ]]; then
  git clone --single-branch --branch main "$pages_url" "$pages"
fi
if [[ $(git -C "$pages" remote get-url origin) != "$pages_url" ||
      $(git -C "$pages" remote get-url --push origin) != "$pages_url" ||
      $(git -C "$pages" branch --show-current) != main ||
      -n $(git -C "$pages" status --porcelain) ]]; then
  echo 'Check the public checkout and its remote before publishing.' >&2
  exit 1
fi
git -C "$pages" fetch origin main
git -C "$pages" merge --ff-only FETCH_HEAD
if [[ $(git -C "$pages" rev-parse HEAD) != "$(git -C "$pages" rev-parse FETCH_HEAD)" ]]; then
  echo 'Public checkout has unpublished commits. Review before continuing.' >&2
  exit 1
fi
bash scripts/sync_pages.sh "$pages"
if git -C "$pages" diff --cached --quiet; then
  echo 'Website already up to date.'
  exit 0
fi
git -C "$pages" diff --cached --stat
git -C "$pages" commit -m 'Update mobile manipulation survey' -m "Survey-source: $revision" -- "$site"
git -C "$pages" push origin HEAD:refs/heads/main
echo "GitHub Pages will deploy https://captain-robotics.github.io/$site/"
