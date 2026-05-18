// =====================
// TARNISHED.DEV - JAVASCRIPT
// =====================

// Petit utilitaire : évite les erreurs si un élément n'existe pas sur une page
function getElement(id) {
  return document.getElementById(id);
}

// Normalise les réponses : minuscules, sans accents, espaces propres
function normalizeText(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

// =====================
// FEU DE CAMP - CITATIONS
// =====================

function newQuote() {
  const quoteElement = getElement("quote");

  if (!quoteElement) {
    return;
  }

  const quotes = [
    "Chaque erreur est une tentative de plus vers la réussite.",
    "Un bug n’est pas une défaite, c’est une énigme à résoudre.",
    "Comme face à un boss, il faut observer avant d’agir.",
    "La progression vient avec la patience, pas avec la précipitation.",
    "Même le plus grand boss finit par tomber après assez d’essais.",
    "Un bon développeur n’évite pas les erreurs : il apprend à les comprendre."
  ];

  const random = Math.floor(Math.random() * quotes.length);

  quoteElement.textContent = quotes[random];
}

// =====================
// SYSTÈME DE LEVEL UP
// =====================

let level = 1;
const maxLevel = 5;
let runes = 0;
let runesNeeded = 100;

let htmlStat = 15;
let cssStat = 12;
let jsStat = 9;
let logicStat = 11;
let mindStat = 17;
let creativityStat = 14;

function updateDisplay() {
  const levelElement = getElement("level");
  const runesElement = getElement("runes");
  const runesNeededElement = getElement("runes-needed");

  const htmlStatElement = getElement("html-stat");
  const cssStatElement = getElement("css-stat");
  const jsStatElement = getElement("js-stat");
  const logicStatElement = getElement("logic-stat");
  const mindStatElement = getElement("mind-stat");
  const creativityStatElement = getElement("creativity-stat");

  const progressFillElement = getElement("progress-fill");

  const htmlBar = getElement("html-bar");
  const cssBar = getElement("css-bar");
  const jsBar = getElement("js-bar");
  const logicBar = getElement("logic-bar");
  const mindBar = getElement("mind-bar");
  const creativityBar = getElement("creativity-bar");

  if (levelElement) {
    levelElement.textContent = level;
  }

  if (runesElement) {
    runesElement.textContent = runes;
  }

  if (runesNeededElement) {
    runesNeededElement.textContent = runesNeeded;
  }

  if (htmlStatElement) {
    htmlStatElement.textContent = htmlStat;
  }

  if (cssStatElement) {
    cssStatElement.textContent = cssStat;
  }

  if (jsStatElement) {
    jsStatElement.textContent = jsStat;
  }

  if (logicStatElement) {
    logicStatElement.textContent = logicStat;
  }

  if (mindStatElement) {
    mindStatElement.textContent = mindStat;
  }

  if (creativityStatElement) {
    creativityStatElement.textContent = creativityStat;
  }

  let progress = (runes / runesNeeded) * 100;

  if (progress > 100) {
    progress = 100;
  }

  if (progressFillElement) {
    progressFillElement.style.width = progress + "%";
  }

  if (htmlBar) {
    htmlBar.style.width = htmlStat * 5 + "%";
  }

  if (cssBar) {
    cssBar.style.width = cssStat * 5 + "%";
  }

  if (jsBar) {
    jsBar.style.width = jsStat * 5 + "%";
  }

  if (logicBar) {
    logicBar.style.width = logicStat * 5 + "%";
  }

  if (mindBar) {
    mindBar.style.width = mindStat * 5 + "%";
  }

  if (creativityBar) {
    creativityBar.style.width = creativityStat * 5 + "%";
  }
}

function gainRunes() {
  if (level >= maxLevel) {
    showAchievement();
    return;
  }

  runes = runes + 25;
  updateDisplay();
  saveGame();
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

  htmlStat = htmlStat + 2;
  cssStat = cssStat + 2;
  jsStat = jsStat + 2;
  logicStat = logicStat + 2;
  mindStat = mindStat + 2;
  creativityStat = creativityStat + 2;

    updateDisplay();
    saveGame();

    if (level === maxLevel) {
      showAchievement();
    }
  }
}

function showAchievement() {
  const achievement = getElement("achievement");

  if (!achievement) {
    return;
  }

  achievement.classList.add("show");

  setTimeout(function() {
    achievement.classList.remove("show");
  }, 4000);
}

// =====================
// BOSS FIGHT
// =====================

const bossQuestions = [
  // SIMPLES
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML sert à créer un paragraphe ?",
    answer: "p",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML sert à créer un lien ?",
    answer: "a",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriété CSS change la couleur du texte ?",
    answer: "color",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML crée un titre principal ?",
    answer: "h1",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriété CSS ajoute un espace intérieur ?",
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
    question: "Quel attribut HTML définit l’adresse d’un lien ?",
    answer: "href",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriété CSS centre le texte ?",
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
    question: "Quelle propriété CSS change la taille du texte ?",
    answer: "font-size",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle balise HTML crée une liste à puces ?",
    answer: "ul",
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "https://eldenring.wiki.fextralife.com/file/Elden-Ring/skeletal_bandit_enemies_elden_ring_wiki_600px.jpg",
    question: "Quelle propriété CSS ajoute une ombre ?",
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
    question: "Quelle propriété CSS arrondit les coins ?",
    answer: "border-radius",
    minReward: 20,
    maxReward: 40
  },

  // INTERMÉDIAIRES
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet d’utiliser Flexbox ?",
    answer: "display flex",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript sélectionne un élément par ID ?",
    answer: "getelementbyid",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS empêche le contenu de dépasser ?",
    answer: "overflow",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS fixe un élément pendant le scroll ?",
    answer: "position sticky",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS place un élément au centre horizontalement avec Flexbox ?",
    answer: "justify-content",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle fonction JavaScript transforme un texte en minuscules ?",
    answer: "tolowercase",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS gère les animations ?",
    answer: "animation",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS met une image en fond ?",
    answer: "background-image",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript exécute du code après un délai ?",
    answer: "settimeout",
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quel attribut HTML ouvre un lien dans un nouvel onglet ?",
    answer: "target",
    minReward: 60,
    maxReward: 120
  },

  // COMPLEXES
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet de superposer un élément au-dessus d’un autre ?",
    answer: "z-index",
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet de rendre un fond semi-transparent ?",
    answer: "rgba",
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet de flouter l’arrière-plan ?",
    answer: "backdrop-filter",
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quel objet JavaScript permet de générer un nombre aléatoire ?",
    answer: "math.random",
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript enlève les espaces avant et après un texte ?",
    answer: "trim",
    minReward: 150,
    maxReward: 250
  }
];

let currentBoss = null;

function openBossFight() {
  const bossModal = getElement("boss-modal");
  const bossImage = getElement("boss-image");
  const bossDifficulty = getElement("boss-difficulty");
  const bossQuestion = getElement("boss-question");
  const bossAnswer = getElement("boss-answer");
  const bossResult = getElement("boss-result");

  if (!bossModal || !bossImage || !bossDifficulty || !bossQuestion || !bossAnswer || !bossResult) {
    return;
  }

  const random = Math.floor(Math.random() * bossQuestions.length);
  currentBoss = bossQuestions[random];

  bossImage.src = currentBoss.image;
  bossDifficulty.textContent = "Difficulté : " + currentBoss.difficulty;
  bossQuestion.textContent = currentBoss.question;
  bossAnswer.value = "";
  bossResult.textContent = "";

  bossModal.classList.add("show");
}

function closeBossFight() {
  const bossModal = getElement("boss-modal");

  if (!bossModal) {
    return;
  }

  bossModal.classList.remove("show");
}

function checkBossAnswer() {
  const bossAnswer = getElement("boss-answer");
  const bossResult = getElement("boss-result");

  if (!bossAnswer || !bossResult || !currentBoss) {
    return;
  }

  const userAnswer = normalizeText(bossAnswer.value);
  const correctAnswer = normalizeText(currentBoss.answer);

  const reward = Math.floor(
    Math.random() * (currentBoss.maxReward - currentBoss.minReward + 1)
  ) + currentBoss.minReward;

  if (userAnswer === correctAnswer) {
    runes = runes + reward;

    bossResult.textContent = "Victoire ! Tu gagnes " + reward + " runes.";

    updateDisplay();
    saveGame();

    setTimeout(closeBossFight, 1800);
  } else {
    const lostRunes = Math.floor(runes * 0.05);

    runes = Math.max(0, runes - lostRunes);

    bossResult.textContent = "Défaite... Tu perds " + lostRunes + " runes.";

    updateDisplay();
    saveGame();
  }
}

// =====================
// EXPLORATION DES ZONES
// =====================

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
    name: "cime des géants",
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
  const zoneModal = getElement("zone-modal");
  const zoneImage = getElement("zone-image");
  const zoneAnswer = getElement("zone-answer");
  const zoneResult = getElement("zone-result");

  if (!zoneModal || !zoneImage || !zoneAnswer || !zoneResult) {
    return;
  }

  const random = Math.floor(Math.random() * zones.length);
  currentZone = zones[random];

  zoneImage.src = currentZone.image;
  zoneAnswer.value = "";
  zoneResult.textContent = "";

  zoneModal.classList.add("show");
}

function closeZoneExplorer() {
  const zoneModal = getElement("zone-modal");

  if (!zoneModal) {
    return;
  }

  zoneModal.classList.remove("show");
}

function checkZoneAnswer() {
  const zoneAnswer = getElement("zone-answer");
  const zoneResult = getElement("zone-result");

  if (!zoneAnswer || !zoneResult || !currentZone) {
    return;
  }

  const userAnswer = normalizeText(zoneAnswer.value);
  const correctAnswer = normalizeText(currentZone.name);

  if (userAnswer === correctAnswer) {
    const reward = Math.floor(
      Math.random() * (currentZone.maxReward - currentZone.minReward + 1)
    ) + currentZone.minReward;

    runes = runes + reward;

    zoneResult.textContent = "Exploration réussie ! +" + reward + " runes.";

    updateDisplay();
    saveGame();

    setTimeout(closeZoneExplorer, 1800);
  } else {
    const lostRunes = Math.floor(runes * 0.03);

    runes = Math.max(0, runes - lostRunes);

    zoneResult.textContent = "Tu t’es perdu... -" + lostRunes + " runes.";

    updateDisplay();
    saveGame();
  }
}

// Initialisation propre après chargement de la page
window.addEventListener("DOMContentLoaded", function() {
  updateDisplay();
  saveGame();
});

function saveGame() {
  const playerData = {
    level: level,
    runes: runes,
    runesNeeded: runesNeeded,

    htmlStat: htmlStat,
    cssStat: cssStat,
    jsStat: jsStat,
    logicStat: logicStat,
    mindStat: mindStat,
    creativityStat: creativityStat
  };

  localStorage.setItem(
    "tarnishedSave",
    JSON.stringify(playerData)
  );
}

function loadGame() {
  const savedGame =
    localStorage.getItem("tarnishedSave");

  if (savedGame) {
    const data = JSON.parse(savedGame);

    level = data.level;
    runes = data.runes;
    runesNeeded = data.runesNeeded;

    htmlStat = data.htmlStat;
    cssStat = data.cssStat;
    jsStat = data.jsStat;
    logicStat = data.logicStat;
    mindStat = data.mindStat;
    creativityStat = data.creativityStat;
  }

  updateDisplay();
}

loadGame();