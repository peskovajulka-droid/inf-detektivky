const tasks = {
  start: {
    place: "ÚLOHA 1 · MIESTO ČINU",
    title: "Zvláštna sieť na počítači",
    story: "V obchode s elektronikou, ktorý vykradli, si detektív Algor všimol na počítači zvláštnu štvorčekovú sieť. Doplň chýbajúce čísla podľa vzoru a spočítaj ich.",
    challenge: "<div class=\"placeholder-visual\"><span>0</span><span>1</span><span>10</span><span>11</span><span>?</span></div><p>Doplň chýbajúce políčka v pracovnom liste. Výsledok ťa navedie k ďalšiemu domčeku.</p>"
  },
  "task-2": {
    place: "ÚLOHA 2 · POŠTA",
    title: "Ktoré schránky otvoril?",
    story: "Poštový bezpečnostný systém zapisuje otvorenú schránku ako 1 a zatvorenú ako 0. Záznam zachytil Binariho kód. Preveď ho do desiatkovej sústavy a zisti číslo schránky.",
    challenge: "<div class=\"binary-code\">100101</div><p>Každá číslica označuje stav jednej schránky: <b>1 = otvorená</b>, <b>0 = zatvorená</b>. Zapíš číslo schránky v desiatkovej sústave.</p>"
  },
  "task-3": {
    place: "ÚLOHA 3 · HRAČKÁRSTVO",
    title: "Kartičky s číselnými hodnotami",
    story: "V hračkárstve sa našli kartičky s hodnotami mocnín dvojky. Otoč kartičky, ktoré potrebuješ, a vytvor zadané čísla.",
    challenge: "<div class=\"cards\"><span>16</span><span>8</span><span>4</span><span>2</span><span>1</span></div><p>Preveď tieto čísla do desiatkovej sústavy: <b>1101₂, 1111₂ a 1010₂</b>. Hodnoty kartičiek ti pomôžu sčítať správne mocniny dvojky.</p>"
  },
  "task-4": {
    place: "ÚLOHA 4 · MAPA ZASTÁVOK",
    title: "Nájdi priechodnú trasu",
    story: "Na mape autobusových zastávok sú cesty označené nulou alebo jednotkou. Po ceste s jednotkou sa dá prejsť, po ceste s nulou nie.",
    challenge: "<div class=\"route-demo\"><span>12</span><i>1</i><span>18</span><i>0</i><span>25</span></div><p>Nájdi cestu od zadanej východiskovej zastávky k cieľovej. Postupne vypíš čísla všetkých zastávok na priechodnej trase.</p>"
  },
  "task-5": {
    place: "ÚLOHA 5 · ZLATNÍCTVO",
    title: "Šifra ukrytá v truhliciach",
    story: "Binari ukryl v zlatníctve správu. Namiesto písmen sú na truhliciach čísla zapísané v dvojkovej sústave.",
    challenge: "<div class=\"binary-code\">01000001 · 01001100 · 01000111</div><p>Použi priložený kľúč v pracovnom liste a premeň dvojkové zápisy na písmená. Aký odkaz zanechal Binari?</p>"
  }
};

const params = new URLSearchParams(location.search);
const taskId = params.get("task") || "start";
const placeId = params.get("place") || "start";
const task = tasks[taskId] || tasks.start;
document.querySelector("#task-place").textContent = task.place;
document.querySelector("#task-title").textContent = task.title;
document.querySelector("#task-story").textContent = task.story;
document.querySelector("#challenge").innerHTML = task.challenge;

document.querySelector("#done-button").addEventListener("click", () => {
  let completed = [];
  try { completed = JSON.parse(localStorage.getItem("binari-completed") || "[]"); } catch { completed = []; }
  if (!completed.includes(taskId)) completed.push(taskId);
  localStorage.setItem("binari-completed", JSON.stringify(completed));
  document.querySelector("#saved-message").textContent = "Postup uložený. Môžeš sa sem kedykoľvek vrátiť cez mapu.";
  setTimeout(() => { location.href = "index.html"; }, 650);
});
