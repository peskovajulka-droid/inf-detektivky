/*
  Kód sa zadáva pri prvom otvorení každého očíslovaného domčeka.
  Po odomknutí zostane domček otvorený do zatvorenia karty prehliadača.
  Uprav kód alebo názov stránky priamo pri príslušnom domčeku.
*/
const places = {
  start: {
    title: "Miesto činu",
    page: "task1.html",
    unlocked: true
  },
  "8": {
    title: "Obchod s mapami · číslo 8",
    code: "1115",
    page: "task4.html"
  },
  "25": {
    title: "Hračkárstvo · domček 25",
    code: "9457",
    page: "task3.html"
  },
  "18": {
    title: "Zlatníctvo · domček 18",
    code: "3294",
    page: "task5.html"
  },
  "13": {
    title: "Zlatníctvo · domček 13",
    code: "2038",
    page: "task6.html"
  },
  "10": {
    title: "Pošta · domček 10",
    code: "3412",
    page: "task2.html"
  }
};

const dialog = document.querySelector("#lock-dialog");
const form = document.querySelector("#code-form");
const input = document.querySelector("#code-input");
const error = document.querySelector("#code-error");
let selectedPlace = null;

// Používame sessionStorage, aby sa postup zachoval pri prepínaní stránok,
// ale po zatvorení karty sa domčeky pri ďalšom hraní znova zamkli.
function getUnlocked() {
  try {
    return JSON.parse(sessionStorage.getItem("binari-unlocked") || '["start"]');
  } catch {
    return ["start"];
  }
}

function saveUnlocked(ids) {
  sessionStorage.setItem("binari-unlocked", JSON.stringify([...new Set(ids)]));
}

function openTask(placeId) {
  const place = places[placeId];
  if (!place?.page) return;
  window.location.href = place.page;
}

// Ak chýba obrázok domčeka, zobrazí sa jednoduchý symbol ako náhrada.
document.querySelectorAll(".house img").forEach((image) => {
  if (image.closest(".start")) {
    image.addEventListener("error", () => {
      if (!image.dataset.extensionlessTried) {
        image.dataset.extensionlessTried = "true";
        image.src = "images/7";
      } else {
        image.hidden = true;
        console.warn("Nenašiel sa obrázok štartovacieho domčeka: images/7.png ani images/7");
      }
    });
    return;
  }

  image.addEventListener("error", () => {
    image.hidden = true;
    const fallback = document.createElement("span");
    fallback.className = "house-art";
    fallback.textContent = "⌂";
    image.parentElement.prepend(fallback);
  }, { once: true });
});

document.querySelectorAll(".house").forEach((house) => {
  house.addEventListener("click", () => {
    const placeId = house.dataset.house;
    const place = places[placeId];
    if (!place) return;

    // Štart otvorí prvé zadanie bez kódu; odomknuté domčeky sa otvoria priamo.
    if (placeId === "start" || getUnlocked().includes(placeId)) {
      openTask(placeId);
      return;
    }

    selectedPlace = placeId;
    document.querySelector("#dialog-title").textContent = place.title;
    input.value = "";
    input.disabled = false;
    input.maxLength = 4;
    form.querySelector("button[type='submit']").disabled = false;
    error.textContent = "";
    dialog.showModal();
    input.focus();
  });
});

document.querySelector(".close").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

input.addEventListener("input", () => {
  input.value = input.value.replace(/\D/g, "").slice(0, 4);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedPlace) return;

  const place = places[selectedPlace];
  if (input.value.length !== 4 || input.value !== place.code) {
    error.textContent = "Nesprávny kód. Zadaj správny štvorciferný kód.";
    input.select();
    return;
  }

  const unlocked = getUnlocked();
  unlocked.push(selectedPlace);
  saveUnlocked(unlocked);
  dialog.close();
  openTask(selectedPlace);
});

// Stav domčekov sa po otvorení mapy zosúladí s postupom v aktuálnej karte.
const unlocked = getUnlocked();
document.querySelectorAll(".house").forEach((house) => {
  const placeId = house.dataset.house;
  house.classList.toggle("is-unlocked", unlocked.includes(placeId));
  house.classList.toggle("is-locked", placeId !== "start" && !unlocked.includes(placeId));
});

const progress = document.querySelector("#progress");
if (progress) {
  let completed = [];
  try {
    completed = JSON.parse(sessionStorage.getItem("binari-completed") || "[]");
  } catch {
    completed = [];
  }
  progress.textContent = `${completed.length} / 5 miest`;
}
