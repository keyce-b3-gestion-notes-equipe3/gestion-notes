import pytest

from gestion_notes.notes import admis, mention, moyenne


def test_moyenne_simple():
    assert moyenne([10, 12, 14]) == 12


def test_mentions():
    assert mention(8) == "Ajourné"
    assert mention(11) == "Passable"
    assert mention(13) == "Assez bien"
    assert mention(15) == "Bien"
    assert mention(17.5) == "Très bien"
    assert mention(18) == "Excellent"
    assert mention(19) == "Excellent"


def test_admis():
    assert admis(10)
    assert not admis(9.99)



def test_moyenne_ponderee():
    assert moyenne([10, 20], [1, 3]) == 17.5


def test_moyenne_coefficients_identiques():
    assert moyenne([10, 12, 14], [1, 1, 1]) == 12


def test_moyenne_coefficients_invalides():
    with pytest.raises(ValueError):
        moyenne([10, 20], [1])


def test_moyenne_coefficients_nuls():
    with pytest.raises(ValueError):
        moyenne([10, 20], [0, 0])
