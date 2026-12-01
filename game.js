const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

let snake =[
    {x:5, y:5},
    {x:4, y:5},
    {x:3, y:5}
];

let food = {x: 10, y: 10};

let dx = 1;
let dy = 0;

let gameState = "title";
const scoreElement = document.getElementById("score");
let score = 0;

function update() {

    if(gameState !== "playing") return;

    const head = {
        x: snake[0].x + dx, 
        y: snake[0].y + dy
    };

    if(head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT)
    {
        gameOver();
        return;
    }

    for(let part of snake){
        if(head.x === part.x && head.y === part.y){
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = "スコア: " + score;
        food.x = Math.floor(Math.random() * TILE_COUNT);
        food.y = Math.floor(Math.random() * TILE_COUNT);
    } else {
        snake.pop();
    }


ctx.clearRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = "lime";
for (let part of snake){
    ctx.fillRect(part.x * GRID_SIZE, part.y * GRID_SIZE, GRID_SIZE,GRID_SIZE);
}

ctx.fillStyle = "red";
ctx.fillRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE,GRID_SIZE);
}

function drawTitle(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "lime";
    ctx.font = "40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("スネークゲーム", canvas.width / 2, canvas.height / 2 - 20);
    ctx.fillStyle = "white";
    ctx.font = "18px sans-serif";
    ctx.fillText("スペースキーでスタート", canvas.width / 2, canvas.height /2 + 30);

}

function gameOver(){
    gameState = "gameover";

    ctx.fillStyle = "red";
    ctx.font = "40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2);

    ctx.font = "18px sans-serif";
    ctx.fillText("スペースキーでリトライ",canvas.width/2, canvas.height/2 + 30);
}

function resetGame(){
    snake = [
        {x:5, y:5},
        {x:4, y:5},
        {x:3, y:5}
    ];
    food = {x: 10, y: 10};
    dx = 1;
    dy = 0;
    gameState = "playing";
    score = 0;
    scoreElement.textContent = "スコア: 0";
}

drawTitle();

setInterval(update, 100);

document.addEventListener("keydown", function(event){

    if(event.key === " " && (gameState === "title" || gameState === "gameover")){
        resetGame();
        return
    }

    if(gameState !== "playing") return;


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

    if(event.key === " " && (gameState === "title" || gameState === "gameover")){
        resetGame();
        return
    }
});