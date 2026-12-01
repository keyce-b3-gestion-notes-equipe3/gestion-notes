from gestion_notes.stats import ecart, mediane, taux_reussite


def test_ecart():
    assert ecart([8, 12, 17]) == 9


def test_mediane():
    assert mediane([12, 8, 17]) == 12
    assert mediane([8, 10, 12, 14]) == 11


def test_taux_reussite():
    assert taux_reussite([12, 8, 15, 9]) == 0.5
    assert taux_reussite([10, 9.99]) == 0.5  # 10 pile est admis
    assert taux_reussite([14, 16]) == 1
