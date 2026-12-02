from gestion_notes.__main__ import main
from gestion_notes.classement import classer


def test_premier():
    etudiants = {"Abena": [12, 14], "Carine": [16, 18], "Daouda": [9, 8]}
    assert classer(etudiants)[0] == (1, "Carine", 17)


def test_dernier():
    etudiants = {"Abena": [12, 14], "Carine": [16, 18], "Daouda": [9, 8]}
    assert classer(etudiants)[-1][1] == "Daouda"

def test_ex_aequo_ordre_alphabetique():
    etudiants = {
        "Bella": [14, 12, 13],
        "Abena": [12, 14, 13],
        "Carine": [16, 17, 18],
    }
    resultat = classer(etudiants)
    noms_ex_aequo = [nom for _, nom, moy in resultat if moy == 13]
    assert noms_ex_aequo == ["Abena", "Bella"]

def test_tri_par_nom():
    etudiants = {"Daouda": [9, 8], "Abena": [12, 14], "Carine": [16, 18]}
    noms = [nom for _, nom, _ in classer(etudiants, tri="nom")]
    assert noms == ["Abena", "Carine", "Daouda"]


def test_tri_par_moyenne_explicite():
    etudiants = {"Abena": [12, 14], "Carine": [16, 18], "Daouda": [9, 8]}
    assert classer(etudiants, tri="moyenne") == classer(etudiants)


def test_cli_option_tri_nom(tmp_path, capsys):
    csv_file = tmp_path / "notes.csv"
    csv_file.write_text("Daouda;9;8\nAbena;12;14\nCarine;16;18\n", encoding="utf-8")

    main([str(csv_file), "--tri", "nom"])
    out = capsys.readouterr().out
    lignes_noms = [line.split()[1] for line in out.splitlines() if line.strip()[:1].isdigit()]
    assert lignes_noms == ["Abena", "Carine", "Daouda"]


def test_ex_aequo_insensible_casse_et_accents():
    etudiants = {"Zoé": [13, 13], "alice": [13, 13], "Émile": [13, 13]}
    noms = [nom for _, nom, _ in classer(etudiants)]
    assert noms == ["alice", "Émile", "Zoé"]


def test_tri_par_nom_insensible_casse_et_accents():
    etudiants = {"Zoé": [10, 12], "alice": [10, 12], "Émile": [10, 12]}
    noms = [nom for _, nom, _ in classer(etudiants, tri="nom")]
    assert noms == ["alice", "Émile", "Zoé"]
