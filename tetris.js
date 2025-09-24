let canvas=document.getElementById('gameCanvas');let ctx=canvas.getContext('2d');
ctx.fillStyle="black";ctx.fillRect(0,0,400,400);saveScore('tetris',Math.floor(Math.random()*100));