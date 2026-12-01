"""Calcul des moyennes et des mentions."""


def moyenne(notes, coefficients=None):
    """Calcule la moyenne simple ou pondérée des notes sur 20."""
    if not notes:
        raise ValueError("Impossible de calculer la moyenne : la liste de notes est vide.")

    if coefficients is None:
        return round(sum(notes) / len(notes), 2)

    if len(notes) != len(coefficients):
        raise ValueError("Les notes et coefficients doivent avoir la même longueur.")

    if sum(coefficients) == 0:
        raise ValueError("La somme des coefficients ne peut pas être nulle.")

    total = sum(note * coef for note, coef in zip(notes, coefficients, strict=True))
    return round(total / sum(coefficients), 2)

def mention(m):
    """Mention correspondant à une moyenne sur 20."""
    if m < 10:
        return "Ajourné"
    if m < 12:
        return "Passable"
    if m < 14:
        return "Assez bien"
    if m < 16:
        return "Bien"
    if m < 18:
        return "Très bien"
    return "Excellent"


def admis(m):
    """Un étudiant est admis à partir de 10 de moyenne."""
    return m >= 10
