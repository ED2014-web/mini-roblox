let canvas=document.getElementById('gameCanvas');let ctx=canvas.getContext('2d');
ctx.fillStyle="pink";ctx.fillRect(0,0,400,400);saveScore('memory',Math.floor(Math.random()*30));