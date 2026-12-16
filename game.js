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
let tileSize = (canvas.height / 8);

let boardSize = canvas.height / 3 * 2;
let mouseX = -1;
let mouseY = -1;
let hoveredRow = -1;
let hoveredCol = -1;
let turn = 1;
let winner = 0;
let options = 0;
let difficulty = 6;
let hard = 7;
let medium = 6;
let easy = 4;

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
    if (winner === 3) return 3;
    return 0;
}

function getSquareBounds(row, col) {
    const x = col * tileSize + tileSize / 4;
    const y = row * tileSize + tileSize * 1.2;
    const size = tileSize - 20;
    return { x, y, size };
}

function checkGridWinner(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const dirs = [
        [0, 1],
        [1, 0],
        [1, 1],
        [-1, 1],
    ];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const player = grid[r][c];
            if (player === 0) continue;

            for (const [dRow, dCol] of dirs) {
                const endRow = r + dRow * 3;
                const endCol = c + dCol * 3;
                if (endRow < 0 || endRow >= rows || endCol < 0 || endCol >= cols) continue;

                if (grid[r + dRow][c + dCol] === player && grid[r + dRow * 2][c + dCol * 2] === player && grid[endRow][endCol] === player) {
                    return player;
                }
            }
        }
    }
    return 0;
}

function countOutcomes(grid, currentPlayer, movesLeft, isPlayerReply = false) {
    const win = checkGridWinner(grid);

    if (win === 2) return 10;
    if (win === 1) {
        return isPlayerReply ? -100000 : -1;
    }
    if (movesLeft === 0) {
        return 0;
    }

    let totalScore = 0;
    const nextPlayer = currentPlayer === 1 ? 2 : 1;
    const nextIsPlayerReply = currentPlayer === 2;

    for (let col = 0; col < grid[0].length; col++) {
        const row = getLowestOpenRow(grid, col);
        if (row === -1) continue;

        const nextGrid = cloneGrid(grid);
        nextGrid[row][col] = currentPlayer;

        totalScore += countOutcomes(nextGrid, nextPlayer, movesLeft - 1, nextIsPlayerReply);
    }
    return totalScore;
}

function cloneGrid(grid) {
    return grid.map((row) => [...row]);
}

function getLowestOpenRow(grid, col) {
    for (let r = grid.length - 1; r >= 0; r--) {
        if (grid[r][col] === 0) return r;
    }
    return -1;
}

function botMove() {
    
    if (winner !== 0) return;
    
    const maxMovesToTest = difficulty;
    let bestScore = -Infinity;
    let chosenCol = -1;
    
    const centerCol = Math.floor(board[0].length / 2);

    for (let col = 0; col < board[0].length; col++) {
        const row = getLowestOpenRow(board, col);
        if (row === -1) continue;
        
        if (chosenCol === -1) chosenCol = col;
        
        const firstClone = cloneGrid(board);
        firstClone[row][col] = 2;

        let score = 0;
        if (checkGridWinner(firstClone) === 2) {
            score = 1000000;
        } else {
            score = countOutcomes(firstClone, 1, maxMovesToTest - 1, true);
        }

        const centerBonus = (centerCol - Math.abs(centerCol - col)) * 2;
        score += centerBonus;

        if (score > bestScore) {
            bestScore = score;
            chosenCol = col;
        }
    }

    if (chosenCol !== -1) {
        const dropRow = getLowestOpenRow(board, chosenCol);
        board[dropRow][chosenCol] = 2;
    }
    
    turn = 1;
}

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    mouseX = (e.clientX - rect.left) * scaleX;
    mouseY = (e.clientY - rect.top) * scaleY;

    hoveredRow = -1;
    hoveredCol = -1;

    for (let col = 0; col < board[0].length; col++) {
        const { x, size } = getSquareBounds(0, col);
        if (mouseX > x && mouseX < x + size) {
            hoveredRow = 0;
            hoveredCol = col;
            break;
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
    // hard button
    if (mouseX > canvas.width / 5 * 4 - 45 && mouseX < canvas.width / 5 * 4 + 75 && mouseY > canvas.height / 3 - 20 && mouseY < canvas.height / 3 + 20) difficulty = hard;
    // medium button
    if (mouseX > canvas.width / 5 * 4 - 45 && mouseX < canvas.width / 5 * 4 + 75 && mouseY > canvas.height / 3 - 20 && mouseY < canvas.height / 3 + 20) difficulty = medium;
    // easy button
    if (mouseX > canvas.width / 5 * 4 - 45 && mouseX < canvas.width / 5 * 4 + 75 && mouseY > canvas.height / 3 - 20 && mouseY < canvas.height / 3 + 20) difficulty = easy;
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
    
    winner = checkWin();

    if (turn === 2 && winner !== 3 && winner !== 1) {
        botMove();
    }
    
    if (winner !== 0) {
        ctx.textAlign = "center";
        ctx.font = "84px sans-serif";
        if (winner === 1) {
            ctx.fillStyle = "blue";
            ctx.fillText("Player wins!", canvas.width / 2, canvas.height / 2);
            ctx.strokeStyle = "black";
            ctx.lineWidth = 4;
            ctx.lineJoin = "round";
            ctx.strokeText("Player wins!", canvas.width / 2, canvas.height / 2);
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

    ctx.textAlign = "center"
    ctx.font = "18px sans-serif";
    //hard
    if (difficulty === 7) {
        ctx.fillStyle = "rgb(200, 200, 200)";
    } else {
        ctx.fillStyle = "white";
    }
    ctx.fillRect(canvas.width / 5 * 4 - 45, canvas.height / 3 - 20, 120, 40)
    ctx.fillStyle = "black";
    ctx.fillText("Hard", canvas.width / 5 * 4 + 15, canvas.height / 3 + 5);
    //medium
    if (difficulty === 6) {
        ctx.fillStyle = "rgb(200, 200, 200)";
    } else {
        ctx.fillStyle = "white";
    }
    ctx.fillRect(canvas.width / 5 * 4 - 45, canvas.height / 3 + 60, 120, 40)
    ctx.fillStyle = "black";
    ctx.fillText("Medium", canvas.width / 5 * 4 + 15, canvas.height / 3 + 85);
    //easy
    if (difficulty === 4) {
        ctx.fillStyle = "rgb(200, 200, 200)";
    } else {
        ctx.fillStyle = "white";
    }
    ctx.fillRect(canvas.width / 5 * 4 - 45, canvas.height / 3 + 140, 120, 40)
    ctx.fillStyle = "black";
    ctx.fillText("Easy", canvas.width / 5 * 4 + 15, canvas.height / 3 + 165);
    
    options = 0;
    for (let i = 0; i < board[0].length; i++) {
        if (board[0][i] === 0) {
            options++;
        }
    }
    if (options === 0) winner = 3;
    
    requestAnimationFrame(gameLoop);
}
gameLoop();