// 第1回：ここにJavaScriptのコードを書いていきます
const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");

const GRID_SIZE = 20;

ctx.fillStyle = "lime";
ctx.fillRect(100,100, GRID_SIZE,GRID_SIZE);

ctx.fillStyle = "red";
ctx.fillRect(350,200, GRID_SIZE,GRID_SIZE);