const cardValues = [16, 8, 4, 2, 1];
const overlay = document.querySelector("#cards-overlay");

cardValues.forEach((value) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "playing-card";
    card.setAttribute("aria-label", `Kartička s hodnotou ${value}`);
    card.setAttribute("aria-pressed", "false");

    card.addEventListener("click", () => {
        const selected = card.classList.toggle("is-selected");
        card.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    overlay.appendChild(card);
});
