// =========================================================
// CartoDrone — script.js
// =========================================================


// ===== MENU =====

// La navigation actuelle utilise les liens HTML.


// ===== OUTIL DE RECOMMANDATION =====


// Je récupère les éléments du formulaire

const formCulture = document.querySelector("#formCulture");
const resultats = document.querySelector("#resultats");
const message = document.querySelector("#message");
const btnAutreCulture = document.querySelector(".btnAutreCulture");


// Je vérifie que je suis sur la page recommandation

if (formCulture && resultats && message) {


    // INFORMATIONS SUR LA CULTURE

    const nomCulture = document.querySelector("#nomCulture");
    const nomScientifique = document.querySelector("#nomScientifique");
    const rendementVise = document.querySelector("#rendementVise");
    const surfaceHa = document.querySelector("#surfaceHa");
    const sourceCulture = document.querySelector("#sourceCulture");


    // LES ELEMENTS DU PREMIER TABLEAU

    const phSol = document.querySelector("#phSol");
    const phCulture = document.querySelector("#phCulture");
    const diagnosticPh = document.querySelector("#diagnosticPh");

    const textureSol = document.querySelector("#textureSol");
    const textureCulture = document.querySelector("#textureCulture");
    const diagnosticTexture = document.querySelector("#diagnosticTexture");

    const matiereSol = document.querySelector("#matiereSol");
    const matiereCulture = document.querySelector("#matiereCulture");
    const diagnosticMatiere = document.querySelector("#diagnosticMatiere");


    // DIAGNOSTIC GENERAL

    const diagnosticGeneral = document.querySelector("#diagnosticGeneral");
    const titreDiagnostic = document.querySelector("#titreDiagnostic");
    const texteDiagnostic = document.querySelector("#texteDiagnostic");


    // Je cache les résultats au chargement de la page

    resultats.hidden = true;


    // Je recherche la culture choisie dans le tableau

    function chercherCulture() {

        const choix = document.querySelector('input[name="culture"]:checked');

        if (!choix) {
            return null;
        }

        for (let i = 0; i < besoinsCultures.length; i++) {

            if (besoinsCultures[i].id === choix.value) {

                return besoinsCultures[i];

            }
        }

        return null;
    }


    // J'affiche les informations de la culture sélectionnée

    function afficherCulture(culture) {

        nomCulture.textContent = culture.nom;

        nomScientifique.textContent = culture.nomScientifique;

        rendementVise.textContent = culture.rendementVise;

        surfaceHa.textContent = analyseSol.surfaceHa;

        sourceCulture.textContent = culture.source;

        document.querySelector("#totalSurface").textContent =
            "Total pour " + analyseSol.surfaceHa + " ha (kg)";

        if (culture.aVerifier === true) {

            message.textContent =
                "Simulation pédagogique : données agronomiques à vérifier.";

        }

    }


    // J'affiche le diagnostic avec une couleur adaptée

    function afficherDiagnostic(element, condition) {

        element.classList.remove("favorable", "defavorable");

        if (condition === true) {

            element.textContent = "✓ Favorable";

            element.classList.add("favorable");

        } else {

            element.textContent = "✗ Défavorable";

            element.classList.add("defavorable");

        }

    }


    // Je vérifie si le pH du sol convient à la culture

    function verifierPh(culture) {

        phSol.textContent = analyseSol.ph;

        phCulture.textContent = culture.phMin + " à " + culture.phMax;

        const phBon = analyseSol.ph >= culture.phMin &&
                      analyseSol.ph <= culture.phMax;

        afficherDiagnostic(diagnosticPh, phBon);

        return phBon;

    }


    // Je vérifie si la texture du sol est adaptée

    function verifierTexture(culture) {

        textureSol.textContent = analyseSol.texture;

        textureCulture.textContent = culture.textures.join(", ");

        const textureBonne =
            culture.textures.includes(analyseSol.texture);

        afficherDiagnostic(diagnosticTexture, textureBonne);

        return textureBonne;

    }


    // Je vérifie la quantité de matière organique

    function verifierMatiere(culture) {

        matiereSol.textContent =
            analyseSol.matiereOrganique + " %";

        matiereCulture.textContent =
            "Minimum " + culture.matiereOrganiqueMin + " %";

        const matiereBonne =
            analyseSol.matiereOrganique >= culture.matiereOrganiqueMin;

        afficherDiagnostic(diagnosticMatiere, matiereBonne);

        return matiereBonne;

    }


    // Je calcule la quantité manquante

    function calculerDeficit(besoin, sol) {

        let deficit = besoin - sol;

        // Si le sol contient suffisamment d'éléments,
        // la quantité manquante est égale à zéro

        if (deficit < 0) {

            deficit = 0;

        }

        return deficit;

    }


    // Je remplis une ligne du deuxième tableau

    function remplirTableau(element, sol, besoin) {

        const deficit = calculerDeficit(besoin, sol);

        const total = deficit * analyseSol.surfaceHa;

        document.querySelector("#" + element + "Sol").textContent =
            sol.toFixed(2);

        document.querySelector("#" + element + "Besoin").textContent =
            besoin.toFixed(2);

        document.querySelector("#" + element + "Deficit").textContent =
            deficit.toFixed(2);

        document.querySelector("#" + element + "Total").textContent =
            total.toFixed(2);

        return deficit;

    }


    // Je convertis la matière organique en kg par hectare

    function calculerMatiereOrganique(culture) {

        // Je convertis les centimètres en mètres

        const profondeur = analyseSol.profondeurCm / 100;

        // Je calcule la masse de terre en tonnes

        const masseTerre =
            10000 * profondeur * analyseSol.densiteApparente;

        // Je convertis les tonnes en kilogrammes

        const masseTerreKg = masseTerre * 1000;

        // Je calcule la matière organique présente dans le sol

        const quantiteSol =
            masseTerreKg * analyseSol.matiereOrganique / 100;

        // Je calcule la quantité théorique recherchée

        const quantiteBesoin =
            masseTerreKg * culture.matiereOrganiqueMin / 100;

        remplirTableau("mo", quantiteSol, quantiteBesoin);

    }


    // Je calcule les déficits des éléments nutritifs

    function calculerApports(culture) {

        const deficitAzote = remplirTableau(
            "azote",
            analyseSol.azote,
            culture.azote
        );

        const deficitPhosphore = remplirTableau(
            "phosphore",
            analyseSol.phosphore,
            culture.phosphore
        );

        const deficitPotassium = remplirTableau(
            "potassium",
            analyseSol.potassium,
            culture.potassium
        );

        calculerMatiereOrganique(culture);

        // Je vérifie si au moins un élément est insuffisant

        if (deficitAzote > 0 ||
            deficitPhosphore > 0 ||
            deficitPotassium > 0) {

            return true;

        } else {

            return false;

        }

    }


    // J'affiche le résultat général de l'analyse

    function afficherConclusion(phBon, textureBonne,
        matiereBonne, manqueElement) {

        diagnosticGeneral.classList.remove(
            "possible",
            "condition",
            "impossible"
        );


        // Cas 1 : le pH ou la texture ne convient pas

        if (phBon === false || textureBonne === false) {

            titreDiagnostic.textContent =
                "Culture déconseillée dans les conditions actuelles";

            texteDiagnostic.textContent =
                "Le pH ou la texture du sol ne correspond pas aux critères retenus pour cette culture.";

            diagnosticGeneral.classList.add("impossible");

        }


        // Cas 2 : la culture nécessite des améliorations

        else if (matiereBonne === false || manqueElement === true) {

            titreDiagnostic.textContent =
                "Culture possible sous conditions";

            texteDiagnostic.textContent =
                "Le pH et la texture conviennent, mais certains éléments sont insuffisants. Consultez le tableau des apports théoriques.";

            diagnosticGeneral.classList.add("condition");

        }


        // Cas 3 : les conditions étudiées sont favorables

        else {

            titreDiagnostic.textContent =
                "Conditions favorables à la culture";

            texteDiagnostic.textContent =
                "Les caractéristiques du sol correspondent aux besoins étudiés de cette culture.";

            diagnosticGeneral.classList.add("possible");

        }

    }


    // Je vérifie que les données nécessaires sont disponibles

    function donneesCompletes(culture) {

        if (analyseSol.surfaceHa === null ||
            analyseSol.profondeurCm === null ||
            analyseSol.densiteApparente === null ||
            analyseSol.ph === null ||
            analyseSol.texture === null ||
            analyseSol.azote === null ||
            analyseSol.phosphore === null ||
            analyseSol.potassium === null ||
            analyseSol.matiereOrganique === null) {

            return false;

        }

        if (culture.phMin === null ||
            culture.phMax === null ||
            culture.azote === null ||
            culture.phosphore === null ||
            culture.potassium === null ||
            culture.matiereOrganiqueMin === null ||
            culture.rendementVise === null ||
            culture.textures.length === 0) {

            return false;

        }

        return true;

    }


    // FONCTION PRINCIPALE

    function analyserCulture(event) {

        // J'empêche le rechargement de la page

        event.preventDefault();

        message.textContent = "";

        resultats.hidden = true;

        const culture = chercherCulture();


        // Je vérifie que l'utilisateur a choisi une culture

        if (culture === null) {

            message.textContent =
                "Veuillez sélectionner une culture.";

            return;

        }


        // Je vérifie que les données sont renseignées

        if (donneesCompletes(culture) === false) {

            message.textContent =
                "Les données nécessaires à cette analyse sont incomplètes.";

            return;

        }


        // J'affiche les informations de la culture

        afficherCulture(culture);


        // Je vérifie les caractéristiques du sol

        const phBon = verifierPh(culture);

        const textureBonne = verifierTexture(culture);

        const matiereBonne = verifierMatiere(culture);


        // Je calcule les éléments manquants

        const manqueElement = calculerApports(culture);


        // J'affiche le diagnostic général

        afficherConclusion(
            phBon,
            textureBonne,
            matiereBonne,
            manqueElement
        );


        // J'affiche les deux tableaux

        resultats.hidden = false;

        resultats.scrollIntoView();

    }


    // Je cache les anciens résultats si la culture change

    function cacherResultats() {

        resultats.hidden = true;

        message.textContent = "";

    }


    // LES EVENEMENTS

    formCulture.addEventListener("submit", analyserCulture);

    formCulture.addEventListener("change", cacherResultats);


    if (btnAutreCulture) {

        btnAutreCulture.addEventListener("click", cacherResultats);

    }

}


// ===== FORMULAIRE DE CONTACT =====

