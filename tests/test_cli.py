
from gestion_notes.__main__ import main


def test_affichage_admis_ajourne(capsys):
    main(["donnees/exemple.csv"])
    lignes = capsys.readouterr().out.splitlines()

    assert len(lignes) == 6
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
