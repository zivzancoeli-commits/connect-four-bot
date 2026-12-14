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

let mouseX = 0;
let mouseY = 0;

canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    mouseX = (e.clientX - rect.left) * scaleX;
    mouseY = (e.clientY - rect.top) * scaleY;
})

function gameLoop() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            ctx.fillRect(col * tileSize + tileSize / 2, row * tileSize + 10, tileSize - 20, tileSize - 20);
            if (mouseX > col * tileSize + tileSize / 2 && mouseX < col * tileSize + tileSize / 2 + tileSize - 20 && mouseY > row * tileSize + 10 && mouseY < row * tileSize + 10 + tileSize - 20) {
                ctx.fillStyle = "rgb(200, 200, 200)";
                ctx.fillRect(col * tileSize + tileSize / 2, row * tileSize + 10, tileSize - 20, tileSize - 20);
                ctx.fillStyle = "white";
            }
        }
    }
    ctx.fillStyle = "rgb(200, 200, 200)";
    ctx.fillRect(mouseX, mouseY, 5, 5);

    requestAnimationFrame(gameLoop);
}
gameLoop();