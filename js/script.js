// =========================================================
// CARTODRONE - SCRIPT.JS
// =========================================================


// ===== MENU =====

// La navigation est réalisée avec les liens HTML.


// =========================================================
// OUTIL DE RECOMMANDATION
// =========================================================


// Je récupère les éléments du formulaire

const formCulture = document.querySelector("#formCulture");
const resultats = document.querySelector("#resultats");
const message = document.querySelector("#message");
const btnAutreCulture = document.querySelector(".btnAutreCulture");


// Je vérifie que le formulaire existe sur la page

if (formCulture && resultats && message) {


    // INFORMATIONS SUR LA CULTURE

    const nomCulture = document.querySelector("#nomCulture");
    const nomScientifique = document.querySelector("#nomScientifique");
    const rendementVise = document.querySelector("#rendementVise");
    const surfaceHa = document.querySelector("#surfaceHa");
    const sourceCulture = document.querySelector("#sourceCulture");
    const totalSurface = document.querySelector("#totalSurface");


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


    // =====================================================
    // RECHERCHER LA CULTURE SELECTIONNEE
    // =====================================================

    function chercherCulture() {

        const choix = document.querySelector(
            'input[name="culture"]:checked'
        );

        if (!choix) {
            return null;
        }

        // Je parcours le tableau des cinq cultures

        for (let i = 0; i < besoinsCultures.length; i++) {

            if (besoinsCultures[i].id === choix.value) {

                return besoinsCultures[i];

            }

        }

        return null;

    }


    // =====================================================
    // AFFICHER LES INFORMATIONS DE LA CULTURE
    // =====================================================

    function afficherCulture(culture) {

        nomCulture.textContent = culture.nom;

        nomScientifique.textContent = culture.nomScientifique;

        rendementVise.textContent = culture.rendementVise;

        surfaceHa.textContent = analyseSol.surfaceHa;

        sourceCulture.textContent = culture.source;

        totalSurface.textContent =
            "Total pour " + analyseSol.surfaceHa + " ha (kg)";


        // Je préviens l'utilisateur si les données
        // doivent encore être vérifiées

        if (culture.aVerifier === true) {

            message.textContent =
                "Simulation pédagogique : données agronomiques à vérifier.";

        }

    }


    // =====================================================
    // AFFICHER LE DIAGNOSTIC DE CHAQUE CRITERE
    // =====================================================

    function afficherDiagnostic(element, condition) {

        // Je supprime les anciennes couleurs

        element.classList.remove("favorable", "defavorable");

        if (condition === true) {

            element.textContent = "✓ Favorable";

            element.classList.add("favorable");

        } else {

            element.textContent = "✗ Défavorable";

            element.classList.add("defavorable");

        }

    }


    // =====================================================
    // VERIFIER LE PH DU SOL
    // =====================================================

    function verifierPh(culture) {

        phSol.textContent = analyseSol.ph;

        phCulture.textContent =
            culture.phMin + " à " + culture.phMax;


        // Le pH doit être compris entre le minimum
        // et le maximum de la culture

        const phBon = analyseSol.ph >= culture.phMin &&
                      analyseSol.ph <= culture.phMax;

        afficherDiagnostic(diagnosticPh, phBon);

        return phBon;

    }


    // =====================================================
    // VERIFIER LA TEXTURE DU SOL
    // =====================================================

    function verifierTexture(culture) {

        textureSol.textContent = analyseSol.texture;

        textureCulture.textContent = culture.textures.join(", ");


        // Je vérifie si la texture du sol se trouve
        // dans la liste des textures favorables

        const textureBonne =
            culture.textures.includes(analyseSol.texture);

        afficherDiagnostic(diagnosticTexture, textureBonne);

        return textureBonne;

    }


    // =====================================================
    // VERIFIER LA MATIERE ORGANIQUE
    // =====================================================

    function verifierMatiere(culture) {

        matiereSol.textContent =
            analyseSol.matiereOrganique + " %";

        matiereCulture.textContent =
            "Minimum " + culture.matiereOrganiqueMin + " %";


        // Je compare la matière organique du sol
        // avec le minimum demandé par la culture

        const matiereBonne =
            analyseSol.matiereOrganique >= culture.matiereOrganiqueMin;

        afficherDiagnostic(diagnosticMatiere, matiereBonne);

        return matiereBonne;

    }


    // =====================================================
    // CALCULER LE DEFICIT
    // =====================================================

    function calculerDeficit(besoin, sol) {

        let deficit = besoin - sol;


        // Si le sol contient suffisamment d'éléments,
        // la quantité manquante est égale à zéro

        if (deficit < 0) {

            deficit = 0;

        }

        return deficit;

    }


    // =====================================================
    // REMPLIR LE DEUXIEME TABLEAU
    // =====================================================

    function remplirTableau(element, sol, besoin) {

        const deficit = calculerDeficit(besoin, sol);


        // Je calcule le déficit pour toute la parcelle

        const total = deficit * analyseSol.surfaceHa;


        // J'affiche les résultats dans les cellules du tableau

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


    // =====================================================
    // CALCULER LA MATIERE ORGANIQUE EN KG/HA
    // =====================================================

    function calculerMatiereOrganique(culture) {

        // Je convertis la profondeur en mètres

        const profondeur = analyseSol.profondeurCm / 100;


        // Je calcule la masse de terre en tonnes
        // pour un hectare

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


        // Je remplis la ligne de la matière organique

        remplirTableau("mo", quantiteSol, quantiteBesoin);

    }


    // =====================================================
    // CALCULER LES APPORTS THEORIQUES
    // =====================================================

    function calculerApports(culture) {

        // Calcul de l'azote

        const deficitAzote = remplirTableau(
            "azote",
            analyseSol.azote,
            culture.azote
        );


        // Calcul du phosphore

        const deficitPhosphore = remplirTableau(
            "phosphore",
            analyseSol.phosphore,
            culture.phosphore
        );


        // Calcul du potassium

        const deficitPotassium = remplirTableau(
            "potassium",
            analyseSol.potassium,
            culture.potassium
        );


        // Calcul de la matière organique

        calculerMatiereOrganique(culture);


        // Je crée un tableau pour enregistrer
        // les éléments nutritifs insuffisants

        const elementsManquants = [];


        if (deficitAzote > 0) {

            elementsManquants.push("azote");

        }

        if (deficitPhosphore > 0) {

            elementsManquants.push("phosphore");

        }

        if (deficitPotassium > 0) {

            elementsManquants.push("potassium");

        }

        return elementsManquants;

    }


    // =====================================================
    // AFFICHER LE DIAGNOSTIC GENERAL
    // =====================================================

    function afficherConclusion(phBon, textureBonne,
        matiereBonne, elementsManquants) {


        // Je supprime les anciennes couleurs du diagnostic

        diagnosticGeneral.classList.remove(
            "possible",
            "condition",
            "impossible"
        );


        // Je prépare le commentaire du diagnostic

        let commentaire = "";


        // CAS 1 : LE PH ET LA TEXTURE SONT DEFAVORABLES

        if (phBon === false && textureBonne === false) {

            titreDiagnostic.textContent =
                "Culture déconseillée dans les conditions actuelles";

            commentaire =
                "Le pH et la texture du sol ne correspondent pas aux critères retenus pour cette culture.";

            diagnosticGeneral.classList.add("impossible");

        }


        // CAS 2 : LE PH EST DEFAVORABLE

        else if (phBon === false) {

            titreDiagnostic.textContent =
                "Culture déconseillée dans les conditions actuelles";

            commentaire =
                "La texture du sol est favorable, mais le pH ne correspond pas aux besoins de cette culture.";

            diagnosticGeneral.classList.add("impossible");

        }


        // CAS 3 : LA TEXTURE EST DEFAVORABLE

        else if (textureBonne === false) {

            titreDiagnostic.textContent =
                "Compatibilité du sol à vérifier";

            commentaire =
                "Le pH est favorable, mais la texture du sol ne figure pas parmi les textures privilégiées pour cette culture.";

            diagnosticGeneral.classList.add("condition");

        }


        // CAS 4 : LA MATIERE ORGANIQUE EST INSUFFISANTE

        else if (matiereBonne === false) {

            titreDiagnostic.textContent =
                "Culture possible sous conditions";

            commentaire =
                "Le pH et la texture du sol sont favorables.";

            diagnosticGeneral.classList.add("condition");

        }


        // CAS 5 : CERTAINS ELEMENTS NUTRITIFS SONT INSUFFISANTS

        else if (elementsManquants.length > 0) {

            titreDiagnostic.textContent =
                "Culture possible sous conditions";

            commentaire =
                "Le pH, la texture et la matière organique sont favorables.";

            diagnosticGeneral.classList.add("condition");

        }


        // CAS 6 : TOUS LES CRITERES SONT FAVORABLES

        else {

            titreDiagnostic.textContent =
                "Conditions favorables à la culture";

            commentaire =
                "Tous les paramètres étudiés correspondent aux besoins de cette culture.";

            diagnosticGeneral.classList.add("possible");

        }


        // Je précise si la matière organique est insuffisante

        if (matiereBonne === false) {

            commentaire +=
                " La teneur en matière organique est insuffisante.";

        }


        // Je précise les éléments nutritifs manquants

        if (elementsManquants.length > 0) {

            commentaire +=
                " Déficits théoriques en " +
                elementsManquants.join(", ") + ".";

            commentaire +=
                " Consultez le tableau des apports théoriques.";

        }


        // J'affiche le commentaire complet

        texteDiagnostic.textContent = commentaire;

    }


    // =====================================================
    // VERIFIER SI LES DONNEES SONT COMPLETES
    // =====================================================

    function donneesCompletes(culture) {

        // Je vérifie les données du sol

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


        // Je vérifie les dimensions de la parcelle

        if (analyseSol.surfaceHa <= 0 ||
            analyseSol.profondeurCm <= 0 ||
            analyseSol.densiteApparente <= 0) {

            return false;

        }


        // Je vérifie les besoins de la culture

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


    // =====================================================
    // FONCTION PRINCIPALE
    // =====================================================

    function analyserCulture(event) {

        // J'empêche le rechargement de la page

        event.preventDefault();


        // J'efface les anciens résultats

        message.textContent = "";

        resultats.hidden = true;


        // Je récupère la culture sélectionnée

        const culture = chercherCulture();


        // Je vérifie que l'utilisateur a choisi une culture

        if (culture === null) {

            message.textContent =
                "Veuillez sélectionner une culture.";

            return;

        }


        // Je vérifie que les données sont disponibles

        if (donneesCompletes(culture) === false) {

            message.textContent =
                "Les données nécessaires à cette analyse sont incomplètes ou invalides.";

            return;

        }


        // J'affiche les informations de la culture

        afficherCulture(culture);


        // Je vérifie les caractéristiques du sol

        const phBon = verifierPh(culture);

        const textureBonne = verifierTexture(culture);

        const matiereBonne = verifierMatiere(culture);


        // Je calcule les apports théoriques

        const elementsManquants = calculerApports(culture);


        // J'affiche le diagnostic général

        afficherConclusion(
            phBon,
            textureBonne,
            matiereBonne,
            elementsManquants
        );


        // J'affiche les deux tableaux

        resultats.hidden = false;


        // Je descends automatiquement vers les résultats

        resultats.scrollIntoView({
            behavior: "smooth"
        });

    }


    // =====================================================
    // CACHER LES ANCIENS RESULTATS
    // =====================================================

    function cacherResultats() {

        resultats.hidden = true;

        message.textContent = "";

    }


    // =====================================================
    // LES EVENEMENTS
    // =====================================================

    formCulture.addEventListener("submit", analyserCulture);

    formCulture.addEventListener("change", cacherResultats);


    if (btnAutreCulture) {

        btnAutreCulture.addEventListener("click", cacherResultats);

    }

}


// =========================================================
// FORMULAIRE DE CONTACT
// =========================================================
const formulaireContact = document.querySelector("#formulaireContact");
const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const email = document.querySelector("#email");
const profil = document.querySelector("#profil");
const objet = document.querySelector("#objet");
/*const message = document.querySelector("#message");*/

const erreurNom = document.querySelector("#erreurNom");
const erreurPrenom = document.querySelector("#erreurPrenom");
const erreurEmail = document.querySelector("#erreurEmail");
const erreurObjet = document.querySelector("#erreurObjet");
const erreurMessage = document.querySelector("#erreurMessage");

const messageConfirmation = document.querySelector("#messageConfirmation");


if (formulaireContact) {

    function afficherErreur(champ, erreur, texte) {

        erreur.textContent = texte;
        champ.classList.add("champErreur");
        champ.classList.remove("champValide");
        champ.setAttribute("aria-invalid", "true");

    }


    function validerChamp(champ, erreur) {

        erreur.textContent = "";
        champ.classList.remove("champErreur");
        champ.classList.add("champValide");
        champ.setAttribute("aria-invalid", "false");

    }


    function verifierFormulaire(event) {

        event.preventDefault();

        let formulaireValide = true;

        messageConfirmation.textContent = "";


        if (nom.value.trim() === "") {

            afficherErreur(nom, erreurNom, "Veuillez saisir votre nom.");
            formulaireValide = false;

        } else {

            validerChamp(nom, erreurNom);

        }


        if (prenom.value.trim() === "") {

            afficherErreur(prenom, erreurPrenom, "Veuillez saisir votre prénom.");
            formulaireValide = false;

        } else {

            validerChamp(prenom, erreurPrenom);

        }


        if (email.value.trim() === "") {

            afficherErreur(email, erreurEmail, "Veuillez saisir votre adresse e-mail.");
            formulaireValide = false;

        } else if (!email.validity.valid) {

            afficherErreur(email, erreurEmail, "Votre adresse e-mail est invalide.");
            formulaireValide = false;

        } else {

            validerChamp(email, erreurEmail);

        }


        if (objet.value === "") {

            afficherErreur(objet, erreurObjet, "Veuillez choisir un sujet.");
            formulaireValide = false;

        } else {

            validerChamp(objet, erreurObjet);

        }


        if (message.value.trim() === "") {

            afficherErreur(message, erreurMessage, "Veuillez saisir votre message.");
            formulaireValide = false;

        } else if (message.value.trim().length < 10) {

            afficherErreur(message, erreurMessage, "Votre message doit contenir au moins 10 caractères.");
            formulaireValide = false;

        } else {

            validerChamp(message, erreurMessage);

        }


        if (formulaireValide === true) {

            const prenomVisiteur = prenom.value.trim();

            formulaireContact.reset();

            messageConfirmation.textContent = "Merci " + prenomVisiteur +
                " ! Votre formulaire est valide. Envoi simulé avec succès.";

        } else {

            const premierChampErreur = formulaireContact.querySelector(".champErreur");

            premierChampErreur.focus();

        }

    }


    function effacerFormulaire() {

        erreurNom.textContent = "";
        erreurPrenom.textContent = "";
        erreurEmail.textContent = "";
        erreurObjet.textContent = "";
        erreurMessage.textContent = "";
        messageConfirmation.textContent = "";

        const champs = formulaireContact.querySelectorAll("input, select, textarea");

        champs.forEach(function(champ) {

            champ.classList.remove("champErreur");
            champ.classList.remove("champValide");
            champ.removeAttribute("aria-invalid");

        });

    }


    formulaireContact.addEventListener("submit", verifierFormulaire);

    formulaireContact.addEventListener("reset", effacerFormulaire);

}
