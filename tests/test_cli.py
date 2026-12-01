import json

from gestion_notes.__main__ import main


def test_affichage_admis_ajourne(capsys):
    main(["donnees/exemple.csv"])
    lignes = capsys.readouterr().out.splitlines()[:6]

    assert lignes[0].endswith("Admis")
    assert lignes[-1].endswith("Ajourné")

def test_seuil_admission(tmp_path, capsys):
    fichier = tmp_path / "notes.csv"
    fichier.write_text(
        "Alice;10;10\n"
        "Bob;9;9\n",
        encoding="utf-8",
    )

    main([str(fichier)])
    lignes = capsys.readouterr().out.splitlines()

    assert lignes[0].endswith("Admis")
    assert lignes[1].endswith("Ajourné")


def test_statistiques(capsys):
    main(["donnees/exemple.csv"])
    sortie = capsys.readouterr().out

    assert "Moyenne de la promotion : 13.05" in sortie
    assert "Médiane : 13.00" in sortie
    assert "Écart : 7.67" in sortie
    assert "Taux de réussite : 83%" in sortie
def test_option_json(tmp_path):
    sortie = tmp_path / "classement.json"

    main(["donnees/exemple.csv", "--json", str(sortie)])

    donnees = json.loads(sortie.read_text(encoding="utf-8"))
    assert len(donnees) == 6
    assert set(donnees[0]) == {"rang", "nom", "moyenne", "mention"}
