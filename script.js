const board = document.getElementById("board");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

let grid = [];
let score = 0;

function initBoard() {
    board.innerHTML = "";
    grid = Array(4).fill().map(() => Array(4).fill(0));
    score = 0;
    scoreEl.textContent = score;
    addRandomTile();
    addRandomTile();
    renderBoard();
}

function renderBoard() {
    board.innerHTML = "";
    grid.forEach(row => {
        row.forEach(val => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            if (val !== 0) {
                cell.textContent = val;
                cell.dataset.value = val;
            }
            board.appendChild(cell);
        });
    });
    scoreEl.textContent = score;
}

function addRandomTile() {
    const emptyCells = [];
    grid.forEach((row, r) => {
        row.forEach((val, c) => {
            if (val === 0) emptyCells.push({ r, c });
        });
    });

    if (emptyCells.length === 0) return;

    const { r, c } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    grid[r][c] = Math.random() < 0.9 ? 2 : 4;
}

function slide(row) {
    row = row.filter(val => val !== 0);
    for (let i = 0; i < row.length - 1; i++) {
        if (row[i] === row[i + 1]) {
            row[i] *= 2;
            score += row[i];
            row[i + 1] = 0;
        }
    }
    row = row.filter(val => val !== 0);
    while (row.length < 4) row.push(0);
    return row;
}

function moveLeft() {
    let changed = false;
    for (let r = 0; r < 4; r++) {
        const newRow = slide(grid[r]);
        if (grid[r].toString() !== newRow.toString()) {
            changed = true;
            grid[r] = newRow;
        }
    }
    if (changed) {
        addRandomTile();
        renderBoard();
    }
}

function moveRight() {
    let changed = false;
    for (let r = 0; r < 4; r++) {
        let row = grid[r].slice().reverse();
        row = slide(row);
        row.reverse();
        if (grid[r].toString() !== row.toString()) {
            changed = true;
            grid[r] = row;
        }
    }
    if (changed) {
        addRandomTile();
        renderBoard();
    }
}

function moveUp() {
    let changed = false;
    for (let c = 0; c < 4; c++) {
        let col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
        col = slide(col);
        for (let r = 0; r < 4; r++) {
            if (grid[r][c] !== col[r]) changed = true;
            grid[r][c] = col[r];
        }
    }
    if (changed) {
        addRandomTile();
        renderBoard();
    }
}

function moveDown() {
    let changed = false;
    for (let c = 0; c < 4; c++) {
        let col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]].reverse();
        col = slide(col);
        col.reverse();
        for (let r = 0; r < 4; r++) {
            if (grid[r][c] !== col[r]) changed = true;
            grid[r][c] = col[r];
        }
    }
    if (changed) {
        addRandomTile();
        renderBoard();
    }
}

function handleKey(e) {
    switch (e.key) {
        case "ArrowLeft": moveLeft(); break;
        case "ArrowRight": moveRight(); break;
        case "ArrowUp": moveUp(); break;
        case "ArrowDown": moveDown(); break;
    }
}

restartBtn.addEventListener("click", initBoard);
window.addEventListener("keydown", handleKey);

// Start game
initBoard();
