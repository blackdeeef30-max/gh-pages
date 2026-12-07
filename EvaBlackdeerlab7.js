let Planets = ["Saturn", "Earth", "Jupiter", "Mars", "Venus", "Mercury","Neptune", "Uranus"];
let myPlanets = [];
let myPlanetsX = [100];
let myPlanetsY = [10];

function setup() {
  createCanvas(500, 500);
  background(120);
  for (let p = 0; p<5; p++){
    let num = Math.floor(random(0,Planets.length));
    console.log(num);
    myPlanets.push(Planets[num]);
    Planets.splice(num,1);
    myPlanetsX.push(random(10,width-90));
    myPlanetsY.push(random(10,height-20));
  }
  console.log(myPlanets);
  for (let p = 1; p<myPlanets.length; p++){
    text(myPlanets[p],myPlanetsX[p],myPlanetsY[p]); 
    circle(3,300,70); //first is left and right
    circle(50,20,70)//middle is where on screen up/down
    circle(200,200,70)//note, last number is the size 
    circle(300,400,70)
    circle(450,220,70)
  }
  text("The remaining planets are: "+Planets,30,240);
  text("The number of remaining Planets: "+Planets.length,50,380);
}