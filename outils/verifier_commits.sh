#!/bin/sh
# Usage : sh outils/verifier_commits.sh [branche_de_base]
# Vérifie les messages de tous les commits de la PR avec le hook commit-msg.
base="origin/${1:-develop}"
statut=0
tmp=$(mktemp)
for sha in $(git rev-list --no-merges "$base..HEAD"); do
  git log -1 --format=%B "$sha" > "$tmp"
  if ! sh .githooks/commit-msg "$tmp"; then
    echo "  (commit $sha)" >&2
    statut=1
  fi
done
rm -f "$tmp"
exit $statut