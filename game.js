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
let winner = 0;
let options = 0;

const DIRECTIONS = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
];

function checkWin() {
    const rows = board.length;
    const cols = board[0].length;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const player = board[r][c];
            if (player === 0) continue;
            
            for (const [dRow, dCol] of DIRECTIONS) {
                const endRow = r + dRow * 3;
                const endCol = c + dCol * 3;

                if (endRow < 0 || endRow >= rows || endCol < 0 || endCol >= cols) {
                    continue;
                }

                if (board[r + dRow][c + dCol] === player && board[r + dRow * 2][c + dCol * 2] === player && board[endRow][endCol] === player) {
                    return player;
                }
            }
        }
    }
    return 0;
}

function getSquareBounds(row, col) {
    const x = col * tileSize + tileSize / 2
    const y = row * tileSize + 10;
    const size = tileSize - 20;
    return { x, y, size };
}

function botMove() {
    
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
    if (turn === 1) {

        if (hoveredRow !== -1 && hoveredCol !== -1) {
            let dropRow = hoveredRow;
    
            while (dropRow + 1 < board.length && board[dropRow + 1][hoveredCol] === 0) {
                dropRow++;
            }
            if (winner !== 0) return;
    
            if (board[dropRow][hoveredCol] === 0 && turn === 1) {
                board[dropRow][hoveredCol] = 1;
                turn = 2;
            }
        }
    }
});

function gameLoop() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (options === 0) winner = 3;
    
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

    if (turn === 2) {
        botMove();
    }
    
    if (winner !== 0) {
        ctx.textAlign = "center";
        ctx.font = "84px sans-serif";
        if (winner === 1) {
            ctx.fillStyle = "blue";
            ctx.fillText("Blue wins!", canvas.width / 2, canvas.height / 2);
            ctx.strokeStyle = "black";
            ctx.lineWidth = 4;
            ctx.lineJoin = "round";
            ctx.strokeText("Blue wins!", canvas.width / 2, canvas.height / 2);
        } else if (winner === 2) {
            ctx.fillStyle = "red";
            ctx.fillText("Bob wins!", canvas.width / 2, canvas.height / 2);
            ctx.strokeStyle = "black";
            ctx.lineWidth = 4;
            ctx.lineJoin = "round";
            ctx.strokeText("Bob wins!", canvas.width / 2, canvas.height / 2);
        } else {
            ctx.fillStyle = "red";
            ctx.fillText("Tie :(", canvas.width / 2, canvas.height / 2);
            ctx.strokeStyle = "black";
            ctx.lineWidth = 4;
            ctx.lineJoin = "round";
            ctx.strokeText("Tie :(", canvas.width / 2, canvas.height / 2);
        }
    }

    options = 0;
    for (let i = 0; i < board[0].length; i++) {
        if (board[0][i] === 0) {
            options++;
        }
    }
    
    winner = checkWin();
    requestAnimationFrame(gameLoop);
}
gameLoop();