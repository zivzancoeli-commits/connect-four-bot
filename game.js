const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const board = [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0]
];
let tileSize = (canvas.height / 6);

let mouseX = -1;
let mouseY = -1;
let hoveredRow = -1;
let hoveredCol = -1;

function getSquareBounds(row, col) {
    const x = col * tileSize + tileSize / 2
    const y = row * tileSize + 10;
    const size = tileSize - 20;
    return { x, y, size };
}

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    mouseX = (e.clientX - rect.left) * scaleX;
    mouseY = (e.clientY - rect.top) * scaleY;

    hoveredRow = -1;
    hoveredCol = -1;

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const { x, y, size } = getSquareBounds(row, col);
            if (mouseX > x && mouseX < x + size && mouseY > y && mouseY < y + size) {
                hoveredRow = row;
                hoveredCol = col;
                return;
            }
        }
    }
});

canvas.addEventListener("click", () => {
    if (hoveredRow !== -1 && hoveredCol !== -1) {
        board[hoveredRow][hoveredCol] = board[hoveredRow][hoveredCol] === 1 ? 0 : 1;
    }
});

function gameLoop() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const { x, y, size } = getSquareBounds(row, col);
            const isHovered = row === hoveredRow && col === hoveredCol;
            const isActive = board[row][col] === 1;

            if (isActive) {
                ctx.fillStyle = "rgb(110, 210, 140)";
            } else if (isHovered) {
                ctx.fillStyle = "rgb(200, 200, 200)";
            } else {
                ctx.fillStyle = "white";
            }

            ctx.fillRect(x, y, size, size);
        }
    }

    requestAnimationFrame(gameLoop);
}
gameLoop();