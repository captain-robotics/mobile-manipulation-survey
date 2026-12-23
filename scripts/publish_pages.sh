#!/usr/bin/env bash
# Publish the survey to GitHub Pages: the site files at main become one commit on the gh-pages branch.
# Run from macOS, Linux or Git Bash with your own GitHub access.
#
#   bash scripts/publish_pages.sh            export and check a local copy; nothing leaves this machine
#   bash scripts/publish_pages.sh --publish  the same, then push it to the PUBLIC site
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

publish=0
case "${1:-}" in
  '') ;;
  --publish) publish=1 ;;
  *) echo "Unknown option: $1" >&2; exit 2 ;;
esac

case "$(git remote get-url origin)" in
  https://github.com/captain-robotics/mobile-manipulation-survey.git) ;;
  git@github.com:captain-robotics/mobile-manipulation-survey.git) ;;
  *) echo 'Run from a checkout of captain-robotics/mobile-manipulation-survey.' >&2; exit 1 ;;
esac
if [[ -n $(git status --porcelain --untracked-files=no) ]]; then
  echo 'Commit or discard local changes first; only committed files are published.' >&2
  exit 1
fi
revision=$(git rev-parse HEAD)
main=$(git ls-remote --exit-code origin refs/heads/main | cut -f1)
if [[ "$main" != "$revision" ]]; then
  echo "HEAD ($revision) must match origin/main ($main)." >&2
  exit 1
fi

work=$(mktemp -d)
bash scripts/sync_pages.sh "$work/mobile-manipulation-survey"
if [[ $publish == 0 ]]; then
  echo "Checked only, nothing published. Preview: python3 -m http.server 8791 --bind 127.0.0.1 --directory '$work'"
  echo 'then open http://127.0.0.1:8791/mobile-manipulation-survey/'
  exit 0
fi

# Build the commit without touching the working tree or the current branch.
export GIT_INDEX_FILE="$work/index"
git --work-tree="$work/mobile-manipulation-survey" add -A -f .
tree=$(git write-tree)
unset GIT_INDEX_FILE
parent=()
published=$(git ls-remote origin refs/heads/gh-pages | cut -f1)
if [[ -n "$published" ]]; then
  git fetch -q origin "$published"
  if [[ $(git rev-parse "$published^{tree}") == "$tree" ]]; then
    echo 'Website already up to date.'
    exit 0
  fi
  parent=(-p "$published")
fi
commit=$(git commit-tree "$tree" ${parent[@]+"${parent[@]}"} -m 'Publish mobile manipulation survey' -m "Survey-source: $revision")
git push origin "$commit:refs/heads/gh-pages"
echo 'Pushed. GitHub Pages will deploy https://captain-robotics.github.io/mobile-manipulation-survey/'
