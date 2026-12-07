
let circleX=20;
let circleY=20;
let windSpeed;
let windDirection;

function setup() {
  createCanvas(400,400)
  background(200)
  circle(circleX,circleY,15)

}

function draw() {
  background(200);
//  circleX=70;
//  circleY=15;
  windSpeed=0.3;
  windDirection=1
  circle(circleX,circleY,15);
  circleX+=windSpeed
  circleY+=1
}

