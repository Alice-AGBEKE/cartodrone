// =========================================================
// CARTODRONE - DONNEES DE L'OUTIL DE RECOMMANDATION
// =========================================================

// Les quantités sont exprimées en kg/ha.
// Azote en N
// Phosphore en P2O5
// Potassium en K2O
// Matière organique en pourcentage

// Les données du sol sont fictives.
// Les rendements sont des objectifs de simulation.
// Le seuil de 2 % de matière organique reste à vérifier.
// Les besoins nutritifs ne sont pas des doses d'engrais.


// =========================================================
// LES RESULTATS DE L'ANALYSE DU SOL
// =========================================================

const analyseSol = {

    parcelle: "INP-HB Nord, Yamoussoukro",

    surfaceHa: 2,

    profondeurCm: 20,

    densiteApparente: 1.3,

    ph: 6.2,

    azote: 80,

    phosphore: 15,

    potassium: 60,

    matiereOrganique: 2.5,

    texture: "limoneuse"

};


// =========================================================
// LES BESOINS DES CINQ CULTURES
// =========================================================

const besoinsCultures = [

    // -------------------------------------------------------
    // 1. MAIS
    // -----------------------------------------------------

    // Rendement simulé de 4 tonnes de grains par hectare
    // FAO tableau 29, page 155
    // Azote = 29.9 x 4
    // Phosphore = 13.5 x 4
    // Potassium = 32.8 x 4

    {

        id: "mais",

        nom: "Maïs",

        nomScientifique: "Zea mays",

        rendementVise: 4,

        phMin: 5.5,

        phMax: 6.8,

        azote: 119.6,

        phosphore: 54,

        potassium: 131.2,

        matiereOrganiqueMin: 2,

        textures: [
            "sablo-limoneuse",
            "limoneuse",
            "limono-argileuse"
        ],

        aVerifier: true,

        source: "FAO, Plant Nutrition for Food Security, 2006, tableau 29, p.155. Useful Tropical Plants, Zea mays.",

        lienSource: "https://www.fao.org/4/a0443e/a0443e.pdf",

        lienCulture: "https://tropical.theferns.info/viewtropical.php?id=Zea+mays"

    },


    // -----------------------------------------------------
    // 2. ARACHIDE
    // -----------------------------------------------------

    // Rendement simulé de 2 tonnes de graines par hectare
    // FAO tableau 29, page 155
    // Azote = 58.1 x 2
    // Phosphore = 19.6 x 2
    // Potassium = 30.1 x 2
    // L'arachide peut fixer une partie de son azote.
    // Le pH indiqué correspond à une plage de tolérance.

    {

        id: "arachide",

        nom: "Arachide",

        nomScientifique: "Arachis hypogaea",

        rendementVise: 2,

        phMin: 4.3,

        phMax: 8.7,

        azote: 116.2,

        phosphore: 39.2,

        potassium: 60.2,

        matiereOrganiqueMin: 2,

        textures: [
            "sableuse",
            "sablo-limoneuse"
        ],

        aVerifier: true,

        source: "FAO, Plant Nutrition for Food Security, 2006, tableau 29, p.155. Useful Tropical Plants, Arachis hypogaea.",

        lienSource: "https://www.fao.org/4/a0443e/a0443e.pdf",

        lienCulture: "https://tropical.theferns.info/viewtropical.php?id=Arachis+hypogaea"

    },


    // -----------------------------------------------------
    // 3. SORGHO
    // -----------------------------------------------------

    // Rendement simulé de 3 tonnes de grains par hectare
    // FAO tableau 29, page 155
    // Azote = 16.4 x 3
    // Phosphore = 7.7 x 3
    // Potassium = 25.5 x 3

    {

        id: "sorgho",

        nom: "Sorgho",

        nomScientifique: "Sorghum bicolor",

        rendementVise: 3,

        phMin: 5.5,

        phMax: 7.5,

        azote: 49.2,

        phosphore: 23.1,

        potassium: 76.5,

        matiereOrganiqueMin: 2,

        textures: [
            "sablo-limoneuse",
            "limoneuse",
            "limono-argileuse",
            "argileuse"
        ],

        aVerifier: true,

        source: "FAO, Plant Nutrition for Food Security, 2006, tableau 29, p.155. Useful Tropical Plants, Sorghum bicolor.",

        lienSource: "https://www.fao.org/4/a0443e/a0443e.pdf",

        lienCulture: "https://tropical.theferns.info/viewtropical.php?id=Sorghum+bicolor"

    },


    // -----------------------------------------------------
    // 4. NIEBE
    // -----------------------------------------------------

    // Simulation pour le niébé fourrager
    // Rendement simulé de 3 tonnes de foin par hectare
    // FAO tableau 28, page 154
    // Azote = 26.8 x 3
    // Phosphore = 5.6 x 3
    // Potassium = 17.9 x 3
    // Ces valeurs concernent les exportations par le foin.
    // Elles ne doivent pas être utilisées pour le niébé grain.
    // Le niébé peut fixer une partie de son azote.

    {

        id: "niebe",

        nom: "Niébé fourrager",

        nomScientifique: "Vigna unguiculata",

        rendementVise: 3,

        phMin: 5.5,

        phMax: 7.5,

        azote: 80.4,

        phosphore: 16.8,

        potassium: 53.7,

        matiereOrganiqueMin: 2,

        textures: [
            "sableuse",
            "sablo-limoneuse",
            "limoneuse"
        ],

        aVerifier: true,

        source: "FAO, Plant Nutrition for Food Security, 2006, tableau 28, p.154, niébé fourrager. FAO Ecocrop, Vigna unguiculata.",

        lienSource: "https://www.fao.org/4/a0443e/a0443e.pdf",

        lienCulture: "https://ecocrop.apps.fao.org/ecocrop/srv/en/dataSheet?id=2153"

    },


    // -----------------------------------------------------
    // 5. MANIOC
    // -----------------------------------------------------

    // Rendement simulé de 20 tonnes de racines par hectare
    // FAO tableau 29, page 155
    // Azote = 5 x 20
    // Phosphore = 2.3 x 20
    // Potassium = 6.8 x 20
    // Le pH indiqué correspond à une plage de tolérance.

    {

        id: "manioc",

        nom: "Manioc",

        nomScientifique: "Manihot esculenta",

        rendementVise: 20,

        phMin: 5.5,

        phMax: 8,

        azote: 100,

        phosphore: 46,

        potassium: 136,

        matiereOrganiqueMin: 2,

        textures: [
            "sableuse",
            "sablo-limoneuse"
        ],

        aVerifier: true,

        source: "FAO, Plant Nutrition for Food Security, 2006, tableau 29, p.155. Useful Tropical Plants, Manihot esculenta.",

        lienSource: "https://www.fao.org/4/a0443e/a0443e.pdf",

        lienCulture: "https://tropical.theferns.info/viewtropical.php?id=Manihot+esculenta"

    }

];
