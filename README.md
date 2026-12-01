# gestion-notes

Petit outil en Python qui calcule les moyennes, les mentions et le classement d'une promotion à partir d'un fichier CSV.

🌐 **Site du projet :** https://keyce-b3-gestion-notes-equipe3.github.io/gestion-notes/

C'est le dépôt de départ du TP final du cours « Versionning avec Git et GitHub » (Bachelor 3, KEYCE). Le code est volontairement simple : ce qui compte dans ce TP, c'est la façon dont votre équipe le fait évoluer avec Git et GitHub.

## Installation

### Prérequis

- **Git** : https://git-scm.com/downloads
- **Python 3.10 ou plus récent** : https://www.python.org/downloads/
  (sous Windows, cochez « Add python.exe to PATH » pendant l'installation)

Vérifiez :

```bash
git --version
python --version     # Linux / macOS : python3 --version
```

### 1. Cloner le dépôt

```bash
git clone https://github.com/keyce-b3-gestion-notes-equipe3/gestion-notes.git
cd gestion-notes
```

### 2. Créer et activer l'environnement virtuel

**Windows (Git Bash ou MSYS2)**

```bash
python -m venv .venv
source .venv/Scripts/activate
```

**Windows (PowerShell)**

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

**Linux / macOS**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Le nom `(.venv)` apparaît alors au début de l'invite de commande.

### 3. Installer le projet et les outils de développement

```bash
pip install -e ".[dev]"
```

### 4. Activer les hooks Git de l'équipe

```bash
git config core.hooksPath .githooks
```

Les hooks refusent les messages de commit hors Conventional Commits et les fichiers sensibles (`.env`, clés privées, fichiers de plus de 5 Mo).

### 5. Vérifier l'installation

```bash
python -m pytest
python -m ruff check .
```

### Problèmes fréquents

| Problème | Solution |
|---|---|
| `pytest: command not found` | Activez l'environnement virtuel, ou lancez `python -m pytest`. |
| PowerShell refuse `Activate.ps1` | Exécutez une fois `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. |
| `No module named venv` (Debian, Ubuntu) | `sudo apt install python3-venv` |
| `fatal: not in a git directory` | Placez-vous dans le dossier du projet (`cd gestion-notes`) avant `git config`. |

## Utilisation

```bash
python -m gestion_notes donnees/exemple.csv
python -m gestion_notes donnees/exemple.csv --export classement.csv
```

Exemple de sortie avec le fichier fourni :

```text
$ python -m gestion_notes donnees/exemple.csv
  1  Carine        17.00  Très bien  Admis
  2  Emmanuel      15.00  Bien  Admis
  3  Bella         13.00  Assez bien  Admis
  4  Abena         13.00  Assez bien  Admis
  5  Fanta         11.00  Passable  Admis
  6  Daouda         9.33  Ajourné  Ajourné
```

Chaque ligne indique le rang, le nom, la moyenne, la mention et la décision (Admis à partir de 10).
## Tests

```bash
pytest
ruff check .
```

## Organisation du dépôt

| Dossier | Contenu |
|---|---|
| `gestion_notes/` | le code (notes, classement, statistiques, lecture et export CSV) |
| `tests/` | les tests pytest |
| `donnees/` | un fichier de notes d'exemple |
| `site/` | le modèle de la page GitHub Pages du projet |
| `outils/` | création des labels, milestones et issues ; génération du site |

## Pour l'équipe

1. Complétez `EQUIPE.md`.
2. Créez les labels, milestones et issues : `python outils/initialiser_github.py --repo <organisation>/<depot>`.
3. Lisez l'énoncé du TP : les règles de branches, de commits et de revue y sont décrites.
