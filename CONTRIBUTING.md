# Contribuer à gestion-notes

## Installation

    python -m venv .venv
    source .venv/bin/activate        # Windows (Git Bash) : source .venv/Scripts/activate
    pip install -e ".[dev]"

## Identité Git (obligatoire)

    git config user.name "Prénom Nom"
    git config user.email "adresse vérifiée de votre compte GitHub"

## Hooks partagés (à activer une fois après le clonage)

    git config core.hooksPath .githooks

- `commit-msg` refuse un message hors Conventional Commits.
- `pre-commit` refuse un fichier `.env`, une clé privée et un fichier de plus de 5 Mo.

Un hook peut être contourné avec `--no-verify`, mais la CI refait la même vérification sur chaque PR. Ne contournez pas les hooks.

## Messages de commit

Format : `type(portée): description`, par exemple `feat(notes): moyenne pondérée`.
Types : feat, fix, chore, docs, test, refactor, style, ci, build, perf, revert.
La portée est en minuscules, sans espace. Un commit = une modification logique.

## Branches (GitFlow)

- `main` : versions publiées, taguées `vX.Y.Z`. Personne n'y pousse directement.
- `develop` : intégration. Personne n'y pousse directement.
- `feature/<n°>-<sujet>` et `fix/<n°>-<sujet>` : créées depuis `develop`.
- `release/X.Y.Z` : préparation d'une version.
- `hotfix/X.Y.Z` : correctif en production, créé depuis `main`.

## Pull requests

1. Avant la revue : `git rebase -i develop`. Pas de commit « wip » ni « correction typo ».
2. La PR vise `develop` et contient `Closes #<numéro>`.
3. Un autre membre relit et commente, puis approuve. Pas de simple « OK ».
4. La CI doit être verte avant la fusion.
5. Signalez tout code écrit avec une IA dans la description de la PR.
