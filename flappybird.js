let canvas=document.getElementById('gameCanvas');let ctx=canvas.getContext('2d');
ctx.fillStyle="skyblue";ctx.fillRect(0,0,400,400);saveScore('flappybird',Math.floor(Math.random()*50));