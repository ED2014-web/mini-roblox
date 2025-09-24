let canvas=document.getElementById('gameCanvas');let ctx=canvas.getContext('2d');
let box=20;let snake=[{x:9*box,y:10*box}];let food={x:Math.floor(Math.random()*19+1)*box,y:Math.floor(Math.random()*19+1)*box};
let d;document.addEventListener("keydown",direction);function direction(e){if(e.keyCode==37&&d!="RIGHT"){d="LEFT";}
else if(e.keyCode==38&&d!="DOWN"){d="UP";}else if(e.keyCode==39&&d!="LEFT"){d="RIGHT";}else if(e.keyCode==40&&d!="UP"){d="DOWN";}}
function draw(){ctx.fillStyle="white";ctx.fillRect(0,0,400,400);for(let i=0;i<snake.length;i++){ctx.fillStyle=(i==0)?"green":"black";ctx.fillRect(snake[i].x,snake[i].y,box,box);}ctx.fillStyle="red";ctx.fillRect(food.x,food.y,box,box);
let snakeX=snake[0].x;let snakeY=snake[0].y;if(d=="LEFT")snakeX-=box;if(d=="UP")snakeY-=box;if(d=="RIGHT")snakeX+=box;if(d=="DOWN")snakeY+=box;
if(snakeX==food.x&&snakeY==food.y){food={x:Math.floor(Math.random()*19+1)*box,y:Math.floor(Math.random()*19+1)*box};}else{snake.pop();}
let newHead={x:snakeX,y:snakeY};if(snakeX<0||snakeY<0||snakeX>=400||snakeY>=400||collision(newHead,snake)){clearInterval(game);saveScore('snake',snake.length);return;}
snake.unshift(newHead);}function collision(head,array){for(let i=0;i<array.length;i++){if(head.x==array[i].x&&head.y==array[i].y){return true;}}return false;}
let game=setInterval(draw,100);