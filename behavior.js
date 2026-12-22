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
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, " ");
}

// Normalise une réponse contenant du code :
// "display: flex;", "<p>" ou "document.getElementById()" deviennent
// "display flex", "p" et "getelementbyid"
function normalizeCode(text) {
  return normalizeText(
    text
      .replace(/[<>(){};"'`]/g, "")
      .replace(/[:=]/g, " ")
  ).replace(/^(document)?\.(?=.)/, "");
}

// Vérifie si la réponse fait partie des réponses acceptées
function isAccepted(userAnswer, acceptedAnswers, normalize) {
  return acceptedAnswers.map(normalize).includes(normalize(userAnswer));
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
const maxStat = 25; // valeur la plus haute possible, atteinte au niveau max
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

  if (progress > 100 || level >= maxLevel) {
    progress = 100;
  }

  if (progressFillElement) {
    progressFillElement.style.width = progress + "%";
  }

  if (htmlBar) {
    htmlBar.style.width = (htmlStat / maxStat) * 100 + "%";
  }

  if (cssBar) {
    cssBar.style.width = (cssStat / maxStat) * 100 + "%";
  }

  if (jsBar) {
    jsBar.style.width = (jsStat / maxStat) * 100 + "%";
  }

  if (logicBar) {
    logicBar.style.width = (logicStat / maxStat) * 100 + "%";
  }

  if (mindBar) {
    mindBar.style.width = (mindStat / maxStat) * 100 + "%";
  }

  if (creativityBar) {
    creativityBar.style.width = (creativityStat / maxStat) * 100 + "%";
  }

  updateBuildPage(progress);
}

// Met à jour les éléments propres à la page Build
function updateBuildPage(progress) {
  const buildLevel = getElement("build-level");

  if (!buildLevel) {
    return;
  }

  const isMaxLevel = level >= maxLevel;

  buildLevel.textContent = level;
  getElement("build-runes").textContent = runes;
  getElement("xp-fill").style.width = progress + "%";

  getElement("xp-title").textContent = isMaxLevel
    ? "Niveau maximum atteint"
    : "Progression vers le niveau " + (level + 1);

  getElement("xp-text").textContent = isMaxLevel
    ? runes + " runes"
    : runes + " / " + runesNeeded + " runes";

  // Compétences : débloquées quand le niveau requis est atteint
  document.querySelectorAll("[data-level]").forEach(function(skill) {
    const unlocked = level >= Number(skill.dataset.level);

    skill.classList.toggle("locked-skill", !unlocked);
    skill.querySelector("span").textContent = unlocked
      ? "Débloquée"
      : "Niv. " + skill.dataset.level;
  });

  // Classe : le Codeur éveillé remplace le Débutant au niveau max
  if (isMaxLevel) {
    getElement("build-class-name").textContent = "Codeur éveillé";
    getElement("class-name").textContent = "Codeur éveillé";
    getElement("class-image").src = "images/build/warrior.jpg";
    getElement("class-text").textContent =
      "Tu as surmonté les épreuves. Continue d’apprendre, l’aventure ne s’arrête pas là.";
    getElement("next-class").hidden = true;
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
    runes = runes - runesNeeded;
    runesNeeded = runesNeeded + 50;

    htmlStat = htmlStat + 2;
    cssStat = cssStat + 2;
    jsStat = jsStat + 2;
    logicStat = logicStat + 2;
    mindStat = mindStat + 2;
    creativityStat = creativityStat + 2;

    updateDisplay();
    saveGame();

    showLevelMessage("Niveau " + level + " atteint !");

    if (level === maxLevel) {
      showAchievement();
    }
  } else {
    showLevelMessage(
      "Il te manque " + (runesNeeded - runes) + " runes pour passer au niveau suivant."
    );
  }
}

function showLevelMessage(message) {
  const levelMessage = getElement("level-message");

  if (levelMessage) {
    levelMessage.textContent = message;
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
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML sert à créer un paragraphe ?",
    answers: ["p"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML sert à créer un lien ?",
    answers: ["a"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS change la couleur du texte ?",
    answers: ["color"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML crée un titre principal ?",
    answers: ["h1"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS ajoute un espace intérieur ?",
    answers: ["padding"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML affiche une image ?",
    answers: ["img"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quel attribut HTML définit l’adresse d’un lien ?",
    answers: ["href"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS centre le texte ?",
    answers: ["text-align"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quel langage rend un site interactif ?",
    answers: ["javascript", "js"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS change la taille du texte ?",
    answers: ["font-size"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML crée une liste à puces ?",
    answers: ["ul"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS ajoute une ombre ?",
    answers: ["box-shadow", "text-shadow"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle balise HTML contient le contenu visible ?",
    answers: ["body"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quel symbole commence une classe CSS ?",
    answers: [".", "point", "le point"],
    minReward: 20,
    maxReward: 40
  },
  {
    difficulty: "Simple",
    image: "images/bestiary/soldat.jpg",
    question: "Quelle propriété CSS arrondit les coins ?",
    answers: ["border-radius"],
    minReward: 20,
    maxReward: 40
  },

  // INTERMÉDIAIRES
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet d’utiliser Flexbox ?",
    answers: ["display flex", "display"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript sélectionne un élément par ID ?",
    answers: ["getelementbyid"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS empêche le contenu de dépasser ?",
    answers: ["overflow", "overflow hidden"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS fixe un élément pendant le scroll ?",
    answers: ["position sticky", "position", "position fixed"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS place un élément au centre horizontalement avec Flexbox ?",
    answers: ["justify-content"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle fonction JavaScript transforme un texte en minuscules ?",
    answers: ["tolowercase"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS gère les animations ?",
    answers: ["animation"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS met une image en fond ?",
    answers: ["background-image", "background"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript exécute du code après un délai ?",
    answers: ["settimeout"],
    minReward: 60,
    maxReward: 120
  },
  {
    difficulty: "Intermédiaire",
    image: "images/boss ennemi.jpg",
    question: "Quel attribut HTML choisit où un lien s’ouvre (par exemple dans un nouvel onglet) ?",
    answers: ["target", "target _blank"],
    minReward: 60,
    maxReward: 120
  },

  // COMPLEXES
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet de superposer un élément au-dessus d’un autre ?",
    answers: ["z-index"],
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle fonction CSS permet d’écrire une couleur semi-transparente ?",
    answers: ["rgba", "rgb", "hsla", "hsl"],
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle propriété CSS permet de flouter l’arrière-plan ?",
    answers: ["backdrop-filter"],
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript génère un nombre aléatoire ?",
    answers: ["math.random"],
    minReward: 150,
    maxReward: 250
  },
  {
    difficulty: "Complexe",
    image: "images/boss ennemi.jpg",
    question: "Quelle méthode JavaScript enlève les espaces avant et après un texte ?",
    answers: ["trim"],
    minReward: 150,
    maxReward: 250
  }
];

let currentBoss = null;
let bossDefeated = false; // empêche de gagner deux fois la même récompense
let bossCloseTimer = null;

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
  bossDefeated = false;
  clearTimeout(bossCloseTimer);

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

  if (!bossAnswer || !bossResult || !currentBoss || bossDefeated) {
    return;
  }

  const reward = Math.floor(
    Math.random() * (currentBoss.maxReward - currentBoss.minReward + 1)
  ) + currentBoss.minReward;

  if (isAccepted(bossAnswer.value, currentBoss.answers, normalizeCode)) {
    bossDefeated = true;
    runes = runes + reward;

    bossResult.textContent = "Victoire ! Tu gagnes " + reward + " runes.";

    updateDisplay();
    saveGame();

    bossCloseTimer = setTimeout(closeBossFight, 1800);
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
    names: ["limgrave", "nécrolimbe"],
    image: "https://static.wikia.nocookie.net/eldenring/images/3/38/ER_Limgrave_First_Step_Panorama.png/revision/latest?cb=20230514131634",
    minReward: 20,
    maxReward: 50
  },
  {
    names: ["caelid"],
    image: "https://static.wikia.nocookie.net/eldenring/images/9/99/ER_Caelid_Gael_Panorama.png/revision/latest?cb=20230514131804",
    minReward: 40,
    maxReward: 70
  },
  {
    names: ["liurnia", "liurnia des lacs", "liurnia of the lakes"],
    image: "https://assetsio.gnwcdn.com/elden-ring-liurnia-of-the-lakes_yKk1aNz.jpg?width=1600&height=900&fit=crop&quality=100&format=png&enable=upscale&auto=webp",
    minReward: 40,
    maxReward: 70
  },
  {
    names: ["plateau d'altus", "plateau altus", "altus", "altus plateau"],
    image: "https://static.wikia.nocookie.net/eldenring/images/3/30/ER_Altus_Plateau_Panorama.png/revision/latest?cb=20230514131855",
    minReward: 60,
    maxReward: 100
  },
  {
    names: ["cime des géants", "cimes des géants"],
    image: "https://i.redd.it/b6rh1yxqh7691.png",
    minReward: 80,
    maxReward: 120
  },
  {
    names: ["siofra", "rivière siofra", "fleuve siofra", "siofra river"],
    image: "https://static.wikia.nocookie.net/eldenring/images/5/55/ER_Siofra_River.png/revision/latest?cb=20230718164332",
    minReward: 90,
    maxReward: 140
  },
  {
    names: ["royaume des ombres", "royaume de l'ombre", "shadow of the erdtree"],
    image: "https://assets-prd.ignimgs.com/2024/02/21/elden-ring-shadow-of-the-erdtree-tree-1708529052235.jpg",
    minReward: 120,
    maxReward: 180
  }
];

let currentZone = null;
let zoneExplored = false; // empêche de gagner deux fois la même récompense
let zoneCloseTimer = null;
let availableZones = zones.slice(); // zones dont l’image se charge

function openZoneExplorer() {
  const zoneModal = getElement("zone-modal");
  const zoneImage = getElement("zone-image");
  const zoneAnswer = getElement("zone-answer");
  const zoneResult = getElement("zone-result");

  if (!zoneModal || !zoneImage || !zoneAnswer || !zoneResult) {
    return;
  }

  zoneExplored = false;
  clearTimeout(zoneCloseTimer);

  zoneAnswer.value = "";
  zoneResult.textContent = "";

  pickZone(zoneImage, zoneResult);

  zoneModal.classList.add("show");
}

// Choisit une zone. Si son image ne charge pas, on en essaie une autre.
function pickZone(zoneImage, zoneResult) {
  if (availableZones.length === 0) {
    currentZone = null;
    zoneImage.hidden = true;
    zoneResult.textContent = "Aucune image disponible. Vérifie ta connexion et recharge la page.";
    return;
  }

  const random = Math.floor(Math.random() * availableZones.length);
  const zone = availableZones[random];

  currentZone = zone;

  zoneImage.onerror = function() {
    availableZones = availableZones.filter(function(item) {
      return item !== zone;
    });

    pickZone(zoneImage, zoneResult);
  };

  zoneImage.src = zone.image;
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

  if (!zoneAnswer || !zoneResult || !currentZone || zoneExplored) {
    return;
  }

  if (isAccepted(zoneAnswer.value, currentZone.names, normalizeText)) {
    zoneExplored = true;

    const reward = Math.floor(
      Math.random() * (currentZone.maxReward - currentZone.minReward + 1)
    ) + currentZone.minReward;

    runes = runes + reward;

    zoneResult.textContent = "Exploration réussie ! +" + reward + " runes.";

    updateDisplay();
    saveGame();

    zoneCloseTimer = setTimeout(closeZoneExplorer, 1800);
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
  loadGame();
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
