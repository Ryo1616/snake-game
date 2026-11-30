// 第1回：ここにJavaScriptのコードを書いていきます
const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const GRID_SIZE = 20;

let snakeX = 5;
let snakeY = 5;

let dx = 1;
let dy = 0;

function update() {
    snakeX += dx;
    snakeY += dy;


ctx.clearRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = "lime";
ctx.fillRect(snakeX * GRID_SIZE, snakeY * GRID_SIZE, GRID_SIZE,GRID_SIZE);

ctx.fillStyle = "red";
ctx.fillRect(350,200, GRID_SIZE,GRID_SIZE);
}
setInterval(update, 100);

document.addEventListener("keydown", function(event){
    if((event.key === "ArrowUp"|| event.key === "w") && dy !== 1){
        dx = 0;
        dy = -1;
    }else if((event.key === "ArrowDown"|| event.key === "s") && dy !== -1){
        dx = 0;
        dy = 1;
    }else if((event.key === "ArrowLeft"|| event.key === "a") && dx !== 1){
        dx = -1;
        dy = 0;
    }else if((event.key === "ArrowRight"|| event.key === "d") && dx !== -1){
        dx = 1;
        dy = 0;
    }
});