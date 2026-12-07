const letters = [
    ["B", "O", "M", "K"],
    ["R", "A", "E", "I"],
    ["C", "V", "S", "T"],
    ["H", "L", "O", "I"],
    ["D", "A", "N", "E"]
];

const letterGrid = document.querySelector("#letter-grid");
const binaryGrid = document.querySelector("#binary-grid");
const nameFields = [...document.querySelectorAll("#name-output input")];

function updateName() {
    const selectedLetters = [...letterGrid.querySelectorAll(".letter-cell.is-selected")]
        .map((cell) => cell.textContent);

    nameFields.forEach((field, index) => {
        field.value = selectedLetters[index] || "";
    });
}

letters.forEach((row, rowIndex) => {
    row.forEach((letter, columnIndex) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "letter-cell";
        cell.textContent = letter;
        cell.setAttribute("aria-label", `Písmeno ${letter}, riadok ${rowIndex + 1}, stĺpec ${columnIndex + 1}`);
        cell.setAttribute("aria-pressed", "false");

        cell.addEventListener("click", () => {
            const selected = cell.classList.toggle("is-selected");
            cell.setAttribute("aria-pressed", selected ? "true" : "false");
            updateName();
        });

        letterGrid.appendChild(cell);
    });
});

for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 4; column += 1) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "binary-cell";
        cell.textContent = "0";
        cell.setAttribute("aria-label", `Riadok ${row + 1}, stĺpec ${column + 1}: nula`);
        cell.setAttribute("aria-pressed", "false");

        cell.addEventListener("click", () => {
            const isOne = cell.textContent === "0";
            cell.textContent = isOne ? "1" : "0";
            cell.classList.toggle("is-one", isOne);
            cell.setAttribute("aria-pressed", isOne ? "true" : "false");
            cell.setAttribute("aria-label", `Riadok ${row + 1}, stĺpec ${column + 1}: ${isOne ? "jednotka" : "nula"}`);
        });

        binaryGrid.appendChild(cell);
    }
}
