// 第1回：ここにJavaScriptのコードを書いていきます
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

function update() {
    const head = {
        x: snake[0].x + dx, 
        y: snake[0].y + dy
    };

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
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