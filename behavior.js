function newQuote() {
  const quotes = [
    "Chaque erreur est une tentative de plus vers la rÃ©ussite.",
    "Un bug nâ€™est pas une dÃ©faite, câ€™est une Ã©nigme Ã  rÃ©soudre.",
    "Comme face Ã  un boss, il faut observer avant dâ€™agir.",
    "La progression vient avec la patience, pas avec la prÃ©cipitation."
  ];

  const random = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").textContent = quotes[random];
}

let level = 1;
let maxLevel = 5;
let runes = 0;
let runesNeeded = 100;

let htmlStat = 10;
let cssStat = 8;
let jsStat = 5;
let mindStat = 20;

function updateDisplay() {
  document.getElementById("level").textContent = level;
  document.getElementById("runes").textContent = runes;
  document.getElementById("runes-needed").textContent = runesNeeded;

  document.getElementById("html-stat").textContent = htmlStat;
  document.getElementById("css-stat").textContent = cssStat;
  document.getElementById("js-stat").textContent = jsStat;
  document.getElementById("mind-stat").textContent = mindStat;

  let progress = (runes / runesNeeded) * 100;

  if (progress > 100) {
    progress = 100;
  }

  document.getElementById("progress-fill").style.width = progress + "%";
}

function gainRunes() {
  if (level >= maxLevel) {
    showAchievement();
    return;
  }

  runes = runes + 25;

  updateDisplay();
}

function levelUp() {
  if (level >= maxLevel) {
    showAchievement();
    return;
  }

  if (runes >= runesNeeded) {
    level = level + 1;
    runes = 0;
    runesNeeded = runesNeeded + 50;

    htmlStat = htmlStat + 5;
    cssStat = cssStat + 5;
    jsStat = jsStat + 4;
    mindStat = mindStat + 10;

    updateDisplay();

    if (level === maxLevel) {
      showAchievement();
    }
  }
}

function showAchievement() {
  const achievement = document.getElementById("achievement");

  achievement.classList.add("show");

  setTimeout(function() {
    achievement.classList.remove("show");
  }, 4000);
}

updateDisplay();


const bossQuestions = [

  // =====================
  // SIMPLES (15)
  // =====================

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML sert Ã  crÃ©er un paragraphe ?",
    answer: "p",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML sert Ã  crÃ©er un lien ?",
    answer: "a",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS change la couleur du texte ?",
    answer: "color",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML crÃ©e un titre principal ?",
    answer: "h1",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS ajoute un espace intÃ©rieur ?",
    answer: "padding",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML affiche une image ?",
    answer: "img",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quel attribut HTML dÃ©finit lâ€™adresse dâ€™un lien ?",
    answer: "href",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS centre le texte ?",
    answer: "text-align",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quel langage rend un site interactif ?",
    answer: "javascript",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS change la taille du texte ?",
    answer: "font-size",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML crÃ©e une liste Ã  puces ?",
    answer: "ul",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS ajoute une ombre ?",
    answer: "box-shadow",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML contient le contenu visible ?",
    answer: "body",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quel symbole commence une classe CSS ?",
    answer: ".",
    minReward: 20,
    maxReward: 40
  },

  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriÃ©tÃ© CSS arrondit les coins ?",
    answer: "border-radius",
    minReward: 20,
    maxReward: 40
  },

  // =====================
  // INTERMÃ‰DIAIRES (10)
  // =====================

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS permet d'utiliser Flexbox ?",
    answer: "display flex",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle mÃ©thode JavaScript sÃ©lectionne un Ã©lÃ©ment par ID ?",
    answer: "getelementbyid",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS empÃªche le contenu de dÃ©passer ?",
    answer: "overflow",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS fixe un Ã©lÃ©ment pendant le scroll ?",
    answer: "position sticky",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS place un Ã©lÃ©ment au centre avec Flexbox horizontalement ?",
    answer: "justify-content",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle fonction JS transforme un texte en minuscules ?",
    answer: "tolowercase",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS gÃ¨re les animations ?",
    answer: "animation",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle propriÃ©tÃ© CSS met une image en fond ?",
    answer: "background-image",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quelle mÃ©thode JS exÃ©cute du code aprÃ¨s un dÃ©lai ?",
    answer: "settimeout",
    minReward: 60,
    maxReward: 120
  },

  {
    difficulty: "IntermÃ©diaire",
    image: "https://media.zenfs.com/en/pc_gamer_708/748a491d22fe168e5ea0ad030cbcdf15",
    question: "Quel attribut HTML ouvre un lien dans un nouvel onglet ?",
    answer: "target",
    minReward: 60,
    maxReward: 120
  },

  // =====================
  // COMPLEXES (5)
  // =====================

  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriÃ©tÃ© CSS permet de superposer un Ã©lÃ©ment au-dessus dâ€™un autre ?",
    answer: "z-index",
    minReward: 150,
    maxReward: 250
  },

  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriÃ©tÃ© CSS permet de rendre un fond semi-transparent ?",
    answer: "rgba",
    minReward: 150,
    maxReward: 250
  },

  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriÃ©tÃ© CSS permet de flouter lâ€™arriÃ¨re-plan ?",
    answer: "backdrop-filter",
    minReward: 150,
    maxReward: 250
  },

  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quel objet JavaScript permet de gÃ©nÃ©rer un nombre alÃ©atoire ?",
    answer: "math.random",
    minReward: 150,
    maxReward: 250
  },

  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle mÃ©thode JavaScript enlÃ¨ve les espaces avant et aprÃ¨s un texte ?",
    answer: "trim",
    minReward: 150,
    maxReward: 250
  }
];


let currentBoss = null;

function openBossFight() {
  const random = Math.floor(Math.random() * bossQuestions.length);

  currentBoss = bossQuestions[random];

  document.getElementById("boss-image").src = currentBoss.image;
  document.getElementById("boss-difficulty").textContent =
    "DifficultÃ© : " + currentBoss.difficulty;

  document.getElementById("boss-question").textContent = currentBoss.question;
  document.getElementById("boss-answer").value = "";
  document.getElementById("boss-result").textContent = "";

  document.getElementById("boss-modal").classList.add("show");
}

function closeBossFight() {
  document.getElementById("boss-modal").classList.remove("show");
}

function checkBossAnswer() {
  const userAnswer = document
    .getElementById("boss-answer")
    .value
    .trim()
    .toLowerCase();

  const reward = Math.floor(
    Math.random() * (currentBoss.maxReward - currentBoss.minReward + 1)
  ) + currentBoss.minReward;

  if (userAnswer === currentBoss.answer.toLowerCase()) {
    runes = runes + reward;

    document.getElementById("boss-result").textContent =
      "Victoire ! Tu gagnes " + reward + " runes.";

    updateDisplay();

    setTimeout(closeBossFight, 1800);
  } else {
    const lostRunes = Math.floor(runes * 0.05);

    runes = runes - lostRunes;

    document.getElementById("boss-result").textContent =
      "DÃ©faite... Tu perds " + lostRunes + " runes.";

    updateDisplay();
  }
}

const zones = [
  {
    name: "limgrave",
    image: "https://static.wikia.nocookie.net/eldenring/images/3/38/ER_Limgrave_First_Step_Panorama.png/revision/latest?cb=20230514131634",
    minReward: 20,
    maxReward: 50
  },

  {
    name: "caelid",
    image: "https://static.wikia.nocookie.net/eldenring/images/9/99/ER_Caelid_Gael_Panorama.png/revision/latest?cb=20230514131804",
    minReward: 40,
    maxReward: 70
  },

  {
    name: "liurnia",
    image: "https://assetsio.gnwcdn.com/elden-ring-liurnia-of-the-lakes_yKk1aNz.jpg?width=1600&height=900&fit=crop&quality=100&format=png&enable=upscale&auto=webp",
    minReward: 40,
    maxReward: 70
  },

  {
    name: "plateau d'altus",
    image: "https://static.wikia.nocookie.net/eldenring/images/3/30/ER_Altus_Plateau_Panorama.png/revision/latest?cb=20230514131855",
    minReward: 60,
    maxReward: 100
  },

  {
    name: "cime des gÃ©ants",
    image: "https://i.redd.it/b6rh1yxqh7691.png",
    minReward: 80,
    maxReward: 120
  },

  {
    name: "siofra",
    image: "https://static.wikia.nocookie.net/eldenring/images/5/55/ER_Siofra_River.png/revision/latest?cb=20230718164332",
    minReward: 90,
    maxReward: 140
  },

  {
    name: "royaume des ombres",
    image: "https://assets-prd.ignimgs.com/2024/02/21/elden-ring-shadow-of-the-erdtree-tree-1708529052235.jpg",
    minReward: 120,
    maxReward: 180
  }
];

let currentZone = null;

function openZoneExplorer() {
  const random =
    Math.floor(Math.random() * zones.length);

  currentZone = zones[random];

  document.getElementById("zone-image").src =
    currentZone.image;

  document.getElementById("zone-answer").value = "";

  document.getElementById("zone-result").textContent = "";

  document.getElementById("zone-modal")
    .classList.add("show");
}

function closeZoneExplorer() {
  document.getElementById("zone-modal")
    .classList.remove("show");
}

function checkZoneAnswer() {
  const userAnswer =
    document
      .getElementById("zone-answer")
      .value
      .trim()
      .toLowerCase();

  if (userAnswer === currentZone.name) {

    const reward =
      Math.floor(
        Math.random() *
        (
          currentZone.maxReward -
          currentZone.minReward + 1
        )
      ) + currentZone.minReward;

    runes = runes + reward;

    document.getElementById("zone-result")
      .textContent =
      "Exploration rÃ©ussie ! +" +
      reward +
      " runes.";

    updateDisplay();

    setTimeout(
      closeZoneExplorer,
      1800
    );

  } else {

    const lostRunes =
      Math.floor(runes * 0.03);

    runes =
      Math.max(
        0,
        runes - lostRunes
      );

    document.getElementById("zone-result")
      .textContent =
      "Tu tâ€™es perdu... -" +
      lostRunes +
      " runes.";

    updateDisplay();
  }
}