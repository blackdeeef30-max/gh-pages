//just like the examples from my notes with pacman
let ballX = [0, 10, 10, 120, 100, 200, 230, 310, 50 ];
let ballY = [20 ,30 ,70 ,90 ,100 ,320 ,50 ,300, 230];
let ballSpeed = [30];
function setup() {
  createCanvas(500,800);
  // the loop for ballX and ballY, also the speed at bottom
  for (let i = 3; i < ballX.length; i++) {
    ballY[i] = 65 + i * 20;
    ballSpeed[i] = i + 4;
  }
  // length of arrays just like when we did pacman
("ballX length:", ballX.length);
("ballY length:", ballY.length);
}
function draw() {
  background(220);
  ballX[30]
  ballY[50] 
//noticed if ballX is low one doesnt move
//below connects back to beginning of learning
  for (let i = 0; i < ballX.length; i++) {
    fill(100, 180, 255);
   //size of them!
    ellipse(ballX[i], ballY[i], 35, 35);
    if (i > 0) {
      ballX[i] = ballX[i] + ballSpeed[i];
      if (ballX[i] > width + 30) {
        ballX[i] = -12;
      }
    }
  }
}
//still don't understand the } reminder to look up how to do it better, and to add this to my notes 