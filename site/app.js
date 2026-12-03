
"use strict";

/*
 * Application interactive de gestion des notes
 * Fonctionne directement dans le navigateur.
 * Les calculs reproduisent la logique du projet Python.
 */

const application = document.getElementById("application");

if (!application) {
    console.error("Élément #application introuvable dans index.html");
} else {

    // --------------------------------------------------
    // 1. DONNÉES INITIALES
    // --------------------------------------------------

    let etudiants = [
        { nom: "Abena", notes: [12, 14, 13] },
        { nom: "Bella", notes: [14, 12, 13] },
        { nom: "Carine", notes: [16, 17, 18] },
        { nom: "Daouda", notes: [9, 8, 11] },
        { nom: "Emmanuel", notes: [15, 14, 16] },
        { nom: "Fanta", notes: [11, 10, 12] }
    ];

    let critereTri = "moyenne";

    // --------------------------------------------------
    // 2. CALCULS
    // --------------------------------------------------

    function moyenne(notes) {
        if (!notes || notes.length === 0) return null;

        return notes.reduce((total, note) => total + note, 0)
            / notes.length;
    }

    function mention(note) {
        if (note < 10) return "Ajourné";
        if (note < 12) return "Passable";
        if (note < 14) return "Assez bien";
        if (note < 16) return "Bien";
        if (note < 18) return "Très bien";
        return "Excellent";
    }

    function estAdmis(note) {
        return note >= 10;
    }

    function normaliserNom(nom) {
        return nom
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function calculerMediane(valeurs) {
        if (valeurs.length === 0) return 0;

        const triees = [...valeurs].sort((a, b) => a - b);
        const milieu = Math.floor(triees.length / 2);

        if (triees.length % 2 === 0) {
            return (triees[milieu - 1] + triees[milieu]) / 2;
        }

        return triees[milieu];
    }

    // --------------------------------------------------
    // 3. CLASSEMENT
    // --------------------------------------------------

    function obtenirClassement() {
        const liste = etudiants
            .filter(e => e.notes.length > 0)
            .map(e => ({
                nom: e.nom,
                notes: [...e.notes],
                moyenne: moyenne(e.notes)
            }));

        liste.sort((a, b) => {
            if (critereTri === "nom") {
                return normaliserNom(a.nom)
                    .localeCompare(normaliserNom(b.nom));
            }

            return b.moyenne - a.moyenne
                || normaliserNom(a.nom).localeCompare(normaliserNom(b.nom));
        });

        // Le projet Python utilise un classement séquentiel :
        // deux étudiants à égalité ont des rangs successifs.
        return liste.map((e, index) => ({
            ...e,
            rang: index + 1
        }));
    }

    // --------------------------------------------------
    // 4. SÉCURITÉ ET AFFICHAGE
    // --------------------------------------------------

    function echapper(texte) {
        return String(texte).replace(/[&<>"']/g, caractere => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[caractere]);
    }

    function afficherApplication() {
        application.innerHTML = `
            <section class="application-notes">

                <div class="app-heading">
                    <div>
                        <p class="app-eyebrow">ESPACE DE DÉMONSTRATION</p>
                        <h2>Gestion des notes</h2>
                        <p>Testez les fonctionnalités de l'application directement ici.</p>
                    </div>
                    <span class="app-status">Application active</span>
                </div>

                <div class="stats-grid" id="statistiques"></div>

                <section class="app-panel">
                    <h3>Ajouter un étudiant</h3>

                    <form id="form-etudiant" class="form-etudiant">
                        <div>
                            <label for="nom-etudiant">Nom de l'étudiant</label>
                            <input
                                id="nom-etudiant"
                                type="text"
                                placeholder="Ex. Jean"
                                maxlength="60"
                                required
                            >
                        </div>

                        <div>
                            <label for="notes-etudiant">Notes sur 20</label>
                            <input
                                id="notes-etudiant"
                                type="text"
                                placeholder="Ex. 12; 15; 14"
                                required
                            >
                        </div>

                        <button type="submit" class="btn-primary">
                            + Ajouter
                        </button>
                    </form>

                    <p class="app-hint">
                        Séparez les notes par des points-virgules.
                        Exemple : 12; 15; 14.
                    </p>
                </section>

                <section class="app-panel">
                    <div class="panel-heading">
                        <div>
                            <h3>Classement de la promotion</h3>
                            <p>Résultats calculés automatiquement.</p>
                        </div>

                        <select id="tri-classement" aria-label="Trier le classement">
                            <option value="moyenne">Par moyenne</option>
                            <option value="nom">Par nom</option>
                        </select>
                    </div>

                    <div class="table-responsive">
                        <table class="table-notes">
                            <thead>
                                <tr>
                                    <th>Rang</th>
                                    <th>Étudiant</th>
                                    <th>Notes</th>
                                    <th>Moyenne</th>
                                    <th>Mention</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody id="tableau-etudiants"></tbody>
                        </table>
                    </div>

                    <p id="message-vide" class="message-vide" hidden>
                        Aucun étudiant enregistré.
                    </p>
                </section>

                <section class="app-panel">
                    <h3>Importer et exporter les données</h3>

                    <div class="actions-fichiers">
                        <label for="import-csv" class="btn-secondary">
                            Importer un CSV
                        </label>
                        <input
                            id="import-csv"
                            type="file"
                            accept=".csv,text/csv"
                            hidden
                        >

                        <button id="export-csv" class="btn-secondary" type="button">
                            Exporter en CSV
                        </button>

                        <button id="export-json" class="btn-secondary" type="button">
                            Exporter en JSON
                        </button>
                    </div>

                    <p class="app-hint">
                        Format attendu : nom;note1;note2;note3.
                    </p>

                    <p id="message-application" role="status" aria-live="polite"></p>
                </section>

            </section>
        `;

        connecterEvenements();
        actualiserAffichage();
    }

    // --------------------------------------------------
    // 5. ACTUALISATION DU TABLEAU ET DES STATISTIQUES
    // --------------------------------------------------

    function actualiserAffichage() {
        afficherStatistiques();
        afficherClassement();
    }

    function afficherStatistiques() {
        const valeurs = etudiants
            .filter(e => e.notes.length > 0)
            .map(e => moyenne(e.notes));

        const nombreEtudiants = etudiants.length;
        const moyennePromotion = valeurs.length
            ? valeurs.reduce((a, b) => a + b, 0) / valeurs.length
            : 0;

        const admis = valeurs.filter(estAdmis).length;
        const tauxReussite = valeurs.length
            ? (admis / valeurs.length) * 100
            : 0;

        const mediane = calculerMediane(valeurs);

        const ecart = valeurs.length
            ? Math.max(...valeurs) - Math.min(...valeurs)
            : 0;

        document.getElementById("statistiques").innerHTML = `
            <div class="stat-card">
                <span>Étudiants</span>
                <strong>${nombreEtudiants}</strong>
            </div>

            <div class="stat-card">
                <span>Moyenne générale</span>
                <strong>${moyennePromotion.toFixed(2)}/20</strong>
            </div>

            <div class="stat-card">
                <span>Taux de réussite</span>
                <strong>${tauxReussite.toFixed(1)}%</strong>
            </div>

            <div class="stat-card">
                <span>Médiane</span>
                <strong>${mediane.toFixed(2)}</strong>
            </div>

            <div class="stat-card">
                <span>Écart</span>
                <strong>${ecart.toFixed(2)}</strong>
            </div>
        `;
    }

    function afficherClassement() {
        const tableau = document.getElementById("tableau-etudiants");
        const messageVide = document.getElementById("message-vide");

        const classement = obtenirClassement();

        tableau.innerHTML = classement.map(e => {
            const statut = estAdmis(e.moyenne) ? "Admis" : "Ajourné";
            const classeStatut = estAdmis(e.moyenne) ? "admis" : "ajourne";

            return `
                <tr>
                    <td>${e.rang}</td>
                    <td><strong>${echapper(e.nom)}</strong></td>
                    <td>${e.notes.join(" ; ")}</td>
                    <td><strong>${e.moyenne.toFixed(2)}/20</strong></td>
                    <td>${mention(e.moyenne)}</td>
                    <td>
                        <span class="statut ${classeStatut}">
                            ${statut}
                        </span>
                    </td>
                    <td>
                        <button
                            class="btn-action"
                            data-action="modifier"
                            data-nom="${echapper(e.nom)}"
                        >Modifier</button>

                        <button
                            class="btn-action btn-delete"
                            data-action="supprimer"
                            data-nom="${echapper(e.nom)}"
                        >Supprimer</button>
                    </td>
                </tr>
            `;
        }).join("");

        messageVide.hidden = classement.length > 0;
    }

    // --------------------------------------------------
    // 6. VALIDATION DES DONNÉES
    // --------------------------------------------------

    function lireNotes(texte) {
        const morceaux = texte
            .split(/[;,]/)
            .map(v => v.trim())
            .filter(v => v !== "");

        if (morceaux.length === 0) {
            throw new Error("Saisissez au moins une note.");
        }

        const notes = morceaux.map(v => {
            const valeur = Number(v.replace(",", "."));

            if (!Number.isFinite(valeur) || valeur < 0 || valeur > 20) {
                throw new Error("Chaque note doit être comprise entre 0 et 20.");
            }

            return valeur;
        });

        return notes;
    }

    function notifier(message, erreur = false) {
        const zone = document.getElementById("message-application");
        zone.textContent = message;
        zone.className = erreur ? "message-erreur" : "message-succes";
    }

    // --------------------------------------------------
    // 7. AJOUT, MODIFICATION ET SUPPRESSION
    // --------------------------------------------------

    function ajouterEtudiant(nom, notes) {
        const nomPropre = nom.trim();

        if (!nomPropre) {
            throw new Error("Le nom est obligatoire.");
        }

        const existe = etudiants.some(
            e => normaliserNom(e.nom) === normaliserNom(nomPropre)
        );

        if (existe) {
            throw new Error("Cet étudiant existe déjà.");
        }

        etudiants.push({
            nom: nomPropre,
            notes: notes
        });
    }

    function modifierEtudiant(nom) {
        const etudiant = etudiants.find(e => e.nom === nom);
        if (!etudiant) return;

        const nouveauNom = prompt("Nom de l'étudiant :", etudiant.nom);
        if (nouveauNom === null) return;

        const nouvellesNotes = prompt(
            "Notes séparées par des points-virgules :",
            etudiant.notes.join("; ")
        );

        if (nouvellesNotes === null) return;

        try {
            const nomPropre = nouveauNom.trim();

            if (!nomPropre) {
                throw new Error("Le nom est obligatoire.");
            }

            const doublon = etudiants.some(
                e => e !== etudiant
                    && normaliserNom(e.nom) === normaliserNom(nomPropre)
            );

            if (doublon) {
                throw new Error("Un autre étudiant possède déjà ce nom.");
            }

            etudiant.nom = nomPropre;
            etudiant.notes = lireNotes(nouvellesNotes);

            actualiserAffichage();
            notifier("Étudiant modifié avec succès.");

        } catch (erreur) {
            notifier(erreur.message, true);
        }
    }

    function supprimerEtudiant(nom) {
        const confirmation = confirm(
            `Voulez-vous vraiment supprimer ${nom} ?`
        );

        if (!confirmation) return;

        etudiants = etudiants.filter(e => e.nom !== nom);

        actualiserAffichage();
        notifier("Étudiant supprimé.");
    }

    // --------------------------------------------------
    // 8. IMPORTATION CSV
    // --------------------------------------------------

    function analyserLigneCSV(ligne) {
        const cellules = [];
        let cellule = "";
        let entreGuillemets = false;

        for (let i = 0; i < ligne.length; i++) {
            const caractere = ligne[i];

            if (caractere === '"') {
                if (entreGuillemets && ligne[i + 1] === '"') {
                    cellule += '"';
                    i++;
                } else {
                    entreGuillemets = !entreGuillemets;
                }
            } else if (caractere === ";" && !entreGuillemets) {
                cellules.push(cellule.trim());
                cellule = "";
            } else {
                cellule += caractere;
            }
        }

        cellules.push(cellule.trim());
        return cellules;
    }

    async function importerCSV(fichier) {
        const contenu = await fichier.text();
        const lignes = contenu.split(/\r?\n/);

        const nouveauxEtudiants = [];

        for (const ligne of lignes) {
            const propre = ligne.trim();

            if (!propre || propre.startsWith("#")) continue;

            const cellules = analyserLigneCSV(propre);

            if (cellules.length < 2) continue;

            const nom = cellules[0];

            const notes = cellules
                .slice(1)
                .filter(v => v !== "")
                .map(v => Number(v.replace(",", ".")));

            if (!nom || notes.length === 0) continue;

            if (notes.some(n => !Number.isFinite(n) || n < 0 || n > 20)) {
                throw new Error(`Notes invalides pour ${nom}.`);
            }

            nouveauxEtudiants.push({ nom, notes });
        }

        if (nouveauxEtudiants.length === 0) {
            throw new Error("Aucun étudiant valide trouvé dans le CSV.");
        }

        const noms = new Set();

        for (const e of nouveauxEtudiants) {
            const cle = normaliserNom(e.nom);

            if (noms.has(cle)) {
                throw new Error(`Nom en double dans le CSV : ${e.nom}.`);
            }

            noms.add(cle);
        }

        etudiants = nouveauxEtudiants;
        actualiserAffichage();

        notifier(`${nouveauxEtudiants.length} étudiant(s) importé(s).`);
    }

    // --------------------------------------------------
    // 9. EXPORTATION CSV ET JSON
    // --------------------------------------------------

    function telecharger(contenu, nomFichier, type) {
        const blob = new Blob([contenu], { type });
        const url = URL.createObjectURL(blob);

        const lien = document.createElement("a");
        lien.href = url;
        lien.download = nomFichier;
        lien.click();

        URL.revokeObjectURL(url);
    }

    function exporterCSV() {
        const lignes = [
            ["rang", "nom", "moyenne", "mention", "statut"].join(";")
        ];

        obtenirClassement().forEach(e => {
            lignes.push([
                e.rang,
                `"${e.nom.replace(/"/g, '""')}"`,
                e.moyenne.toFixed(2),
                mention(e.moyenne),
                estAdmis(e.moyenne) ? "Admis" : "Ajourné"
            ].join(";"));
        });

        telecharger(
            "\uFEFF" + lignes.join("\n"),
            "classement.csv",
            "text/csv;charset=utf-8"
        );

        notifier("Export CSV effectué.");
    }

    function exporterJSON() {
        const donnees = obtenirClassement().map(e => ({
            rang: e.rang,
            nom: e.nom,
            notes: e.notes,
            moyenne: Number(e.moyenne.toFixed(2)),
            mention: mention(e.moyenne),
            statut: estAdmis(e.moyenne) ? "Admis" : "Ajourné"
        }));

        telecharger(
            JSON.stringify(donnees, null, 4),
            "classement.json",
            "application/json"
        );

        notifier("Export JSON effectué.");
    }

    // --------------------------------------------------
    // 10. CONNEXION DES ÉVÉNEMENTS
    // --------------------------------------------------

    function connecterEvenements() {

        document.getElementById("form-etudiant")
            .addEventListener("submit", evenement => {
                evenement.preventDefault();

                const nom = document.getElementById("nom-etudiant").value;
                const texteNotes = document.getElementById("notes-etudiant").value;

                try {
                    const notes = lireNotes(texteNotes);
                    ajouterEtudiant(nom, notes);

                    evenement.target.reset();
                    actualiserAffichage();

                    notifier("Étudiant ajouté avec succès.");

                } catch (erreur) {
                    notifier(erreur.message, true);
                }
            });

        document.getElementById("tri-classement")
            .addEventListener("change", evenement => {
                critereTri = evenement.target.value;
                afficherClassement();
            });

        document.getElementById("tableau-etudiants")
            .addEventListener("click", evenement => {

                const bouton = evenement.target.closest("button[data-action]");
                if (!bouton) return;

                const nom = bouton.dataset.nom;

                if (bouton.dataset.action === "modifier") {
                    modifierEtudiant(nom);
                }

                if (bouton.dataset.action === "supprimer") {
                    supprimerEtudiant(nom);
                }
            });

        document.getElementById("import-csv")
            .addEventListener("change", async evenement => {
                const fichier = evenement.target.files[0];
                if (!fichier) return;

                try {
                    await importerCSV(fichier);
                } catch (erreur) {
                    notifier(erreur.message, true);
                }

                evenement.target.value = "";
            });

        document.getElementById("export-csv")
            .addEventListener("click", exporterCSV);

        document.getElementById("export-json")
            .addEventListener("click", exporterJSON);
    }

    // --------------------------------------------------
    // 11. DÉMARRAGE
    // --------------------------------------------------

    afficherApplication();
}
