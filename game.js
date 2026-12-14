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
let turn = 1;

function getSquareBounds(row, col) {
    const x = col * tileSize + tileSize / 2
    const y = row * tileSize + 10;
    const size = tileSize - 20;
    return { x, y, size };
}

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;

    mouseX = (e.clientX - rect.left) * scaleX;

    hoveredRow = -1;
    hoveredCol = -1;

    for (let col = 0; col < board[0].length; col++) {
        const { x, size } = getSquareBounds(0, col);
        if (mouseX > x && mouseX < x + size) {
            hoveredRow = 0;
            hoveredCol = col;
            return;
        }
    }
});

canvas.addEventListener("click", () => {
    if (hoveredRow !== -1 && hoveredCol !== -1) {
        let dropRow = hoveredRow;

        while (dropRow + 1 < board.length && board[dropRow + 1][hoveredCol] === 0) {
            dropRow++;
        }

        if (board[dropRow][hoveredCol] === 0 && turn === 1) {
            board[dropRow][hoveredCol] = 1;
            turn = 2;
        } else if (board[dropRow][hoveredCol] === 0 && turn === 2) {
            board[dropRow][hoveredCol] = 2;
            turn = 1;
        }
    }
});

function gameLoop() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const { x, y, size } = getSquareBounds(row, col);
            const isHovered = col === hoveredCol;
            const Blue = board[row][col] === 1;
            const Red = board[row][col] === 2;

            if (Blue) {
                ctx.fillStyle = "rgb(10, 10, 255)";
            } else if (Red) {
                ctx.fillStyle = "rgb(255, 10, 10)";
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