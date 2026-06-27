#!/usr/bin/env bash
# Push this folder to a new GitHub repo.
# Usage:
#   GITHUB_TOKEN=ghp_xxx ./push.sh <github-username> <repo-name>
# Requires: git, and the `gh` CLI is optional (script uses the REST API to create the repo).
set -euo pipefail

USER="${1:?usage: ./push.sh <github-username> <repo-name>}"
REPO="${2:?usage: ./push.sh <github-username> <repo-name>}"
: "${GITHUB_TOKEN:?set GITHUB_TOKEN env var with a Personal Access Token (repo scope)}"

# Create the repo via the GitHub API (ignore error if it already exists)
curl -s -o /dev/null -w "create repo: %{http_code}\n" \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"${REPO}\",\"private\":false,\"description\":\"Daily AI Briefing\"}" || true

git init -q
git add -A
git -c user.email="briefing@example.com" -c user.name="AI Briefing" commit -qm "Daily AI Briefing — June 28, 2026" || true
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "https://${USER}:${GITHUB_TOKEN}@github.com/${USER}/${REPO}.git"
git push -u origin main

echo
echo "Pushed. Now enable Pages: Settings → Pages → Deploy from branch → main → / (root)."
echo "Page will be at: https://${USER}.github.io/${REPO}/"
