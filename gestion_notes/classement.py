"""Classement des étudiants par moyenne."""
import unicodedata

from .notes import moyenne


def _cle_nom(nom):
    """Clé de tri alphabétique insensible à la casse et aux accents."""
    decompose = unicodedata.normalize("NFD", nom)
    return "".join(c for c in decompose if not unicodedata.combining(c)).casefold()


def classer(etudiants, tri="moyenne"):
    """Renvoie une liste de (rang, nom, moyenne).

    Par défaut (tri="moyenne"), du meilleur au moins bon ; en cas d'égalité,
    ordre alphabétique (insensible à la casse et aux accents). Si tri="nom",
    par ordre alphabétique du nom. Les étudiants sans note sont ignorés.
    """
    if tri not in ("moyenne", "nom"):
        raise ValueError(f"Critère de tri invalide : {tri!r} (attendu : 'moyenne' ou 'nom').")

    lignes = [(nom, moyenne(notes)) for nom, notes in etudiants.items() if notes]
    if tri == "nom":
        lignes.sort(key=lambda ligne: (_cle_nom(ligne[0]), ligne[0]))
    else:
        lignes.sort(key=lambda ligne: (-ligne[1], _cle_nom(ligne[0]), ligne[0]))
    return [(rang, nom, moy) for rang, (nom, moy) in enumerate(lignes, start=1)]
