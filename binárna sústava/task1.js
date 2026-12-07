const firstRows = [
    "111010100100111",
    "001010101100001"
];

const grid = document.querySelector("#binary-grid");

for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 15; column += 1) {
        const value = row < 2 ? firstRows[row][column] : "0";
        const cell = document.createElement("button");

        cell.className = "binary-cell";
        cell.type = "button";
        cell.textContent = value;
        cell.setAttribute("aria-label", `Riadok ${row + 1}, stĺpec ${column + 1}: ${value}`);
        cell.setAttribute("aria-pressed", value === "1" ? "true" : "false");

        if (value === "1") {
            cell.classList.add("is-one");
        }

        cell.addEventListener("click", () => {
            const nextValue = cell.textContent === "0" ? "1" : "0";
            cell.textContent = nextValue;
            cell.classList.toggle("is-one", nextValue === "1");
            cell.setAttribute("aria-pressed", nextValue === "1" ? "true" : "false");
            cell.setAttribute("aria-label", `Riadok ${row + 1}, stĺpec ${column + 1}: ${nextValue}`);
        });

        grid.appendChild(cell);
    }
}
