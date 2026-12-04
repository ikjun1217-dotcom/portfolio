let z1 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
let z2 = [310, 320, 330, 340, 350, 360, 370, 380, 390, 400];
let isEyeOn = true;

function setup() {
  createCanvas(400, 800).parent('sketch-holder'); // show the canvas inside this page
  frameRate(30);
}

function draw() {
  background(255);

  //head is y = 0 to 200
  drawHead(width / 2, 120);

  //torso is y = 200 to 600
  push();
  translate(0, 200);
  drawTorso(mouseX, mouseY - 200);
  pop();

  let WormM = sin(frameCount * 0.1) * 5;
  let PigeonM = 0;
  let t = frameCount % 100;

  if (t < 25) {PigeonM = t / 25;}
  else if (t < 50) {PigeonM = 1;}
  else if (t < 75) {PigeonM = 0;}

  //legs are y = 600 to 800
  push();
  translate(0, 200);
  ZSleg(0, 400, 1, WormM, PigeonM, t);
  pop();
}

//Torse code - Aditya

function drawTorso(mouseX, mouseY) {

  // // Reference middle line
  // stroke('black');
  // strokeWeight(2);
  // line(200, 0, 200, 400);

  let bodyX = constrain(mouseX, 75, 325);
  let shift = bodyX - 200;

  //main torso
  push();

  strokeWeight(3);
  fill('red');
  ellipse(bodyX, 200, 150, 220);

  fill('orange');
  ellipse(bodyX, 110, 50, 30);
  ellipse(bodyX + 60, 200, 30, 80);

  pop();

  // Head to body connector
  fill(163, 111, 64);
  strokeWeight(2);
  quad(192, 0, 208, 0, 208 + shift, 110, 192 + shift, 110);

  for (let i = 0; i < z1.length; i++) {
    drawline1(z1[i], shift);
  }

  function drawline1(y, shift) {
    let zmap = map(y, 0, 110, 0, shift);

    stroke('black');
    strokeWeight(1.5);
    line(192 + zmap, y, 208 + zmap, y);
  }

  // Body to leg connector
  fill(163, 111, 64);
  strokeWeight(2);
  quad(192, 400, 208, 400, 208 + shift, 310, 192 + shift, 310);

  for (let i = 0; i < z2.length; i++) {
    drawline2(z2[i], shift);
  }

  function drawline2(y, shift) {
    let zmap2 = map(y, 310, 400, shift, 0);

    stroke('black');
    strokeWeight(1.5);
    line(192 + zmap2, y, 208 + zmap2, y);

    // Right arm
    let armY1 = constrain(mouseY, 100, 300);
    let armY2 = constrain(mouseY, 240, 400);

    fill(163, 111, 64);
    strokeWeight(2);
    quad(bodyX + 60, 195, bodyX + 60, 205,
         mouseX + 160, armY1 + 10,
         mouseX + 160, armY1 - 10);

    fill('grey');
    rect(mouseX + 160, armY1 - 20, 30, 40);

    //left arm using armY2
    fill(163, 111, 64);
    quad(bodyX - 74, 195, bodyX - 74, 205,
         mouseX - 130, armY2 - 110,
         mouseX - 130, armY2 - 130);

    fill('grey');
    rect(mouseX - 140, armY2 - 130, 20, 30);
  }
}

//Head code - Ikjuhn

// Click
function mousePressed() {
  isEyeOn = !isEyeOn;
}

// drawHead
function drawHead(x, y) {
  push();
  translate(x, y);

  // 1. antenna
  stroke("#555555");
  strokeWeight(3);
  noFill();

  // antenna R
  beginShape();
  vertex(15, -40);
  vertex(28, -52);
  vertex(22, -63);
  vertex(30, -75);
  endShape();

  // antenna L
  beginShape();
  vertex(-15, -40);
  vertex(-30, -60);
  vertex(-45, -50);
  endShape();

  // colors
  noStroke();
  fill("#FF0055");
  circle(30, -75, 8);
  fill("#333333");
  circle(-45, -50, 8);

  // 2. Head
  rectMode(CENTER);
  stroke("#333333");
  strokeWeight(4);
  fill("#2B2B2B");
  rect(0, 0, 110, 80, 15);

  fill("#111111");
  stroke("#1a1a1a");
  rect(0, 0, 90, 60, 5);

  // isEyeOn
  stroke(isEyeOn ? "#00FFCC" : "#222222");
  strokeWeight(2);
  fill(isEyeOn ? "#0a2222" : "#050505");
  circle(-20, 0, 22);
  circle(20, 0, 22);

  noStroke();
  fill(isEyeOn ? "#00FFCC" : "#111111");
  circle(-20, 0, 8);
  circle(20, 0, 8);

  // 3. Neck
  stroke("#444444");
  strokeWeight(12);
  strokeCap(SQUARE);

  line(0, 40, 0, 50);
  line(0, 65, 0, 80);

  stroke("#00DDAA");
  strokeWeight(2.5);

  if (random(1) > 0.3) {
    drawLightning(0, 50, 0, 65);
    if (random(1) > 0.5) {
      drawLightning(0, 50, 0, 65);
    }
  }

  pop();
}

// Lightning
function drawLightning(x1, y1, x2, y2) {
  push();
  noFill();
  beginShape();
  vertex(x1, y1);
  vertex(x1 + random(-10, 10), y1 + (y2 - y1) * 0.33);
  vertex(x1 + random(-10, 10), y1 + (y2 - y1) * 0.66);
  vertex(x2, y2);
  endShape();
  pop();
}

//Legs code - Ziasi

//Leg Part
function ZSleg(x, y, s, WormM, PigeonM, t) {
  noStroke();
  push();
  translate(x, y);
  scale(s);

  Pigeon(290, 125, -20 * PigeonM); //(x, y, angle)

  Legs(150, WormM); //left
  push();
  translate(400, 0);
  scale(-1, 1);
  Legs(150, WormM); //left
  Legs(150, WormM); //right
  pop();

  let wormSize = 1; //initial size
  if (t >= 45 && t < 85) {wormSize = 0;}
  if (t >= 45 && t < 75) {Eat(290, 125, -20*PigeonM);}
  Hole(250, 140, -45, 1, WormM, wormSize);//This hole

  fill("#87c195");
  ellipse(200, 135, 25, 5);
  ellipse(100, 175, 25, 5);

  Skirt();
  pop();
}

function Skirt() {
  fill("#e9b765");
  rect(190, 0, 20, 10);
  fill("#2f7428");
  quad(190, 10, 210, 10, 275, 80, 125, 80);
}

function Legs(x, WormM) {
  fill("#e9b765");
  rect(x, 75, 20, 65);
  triangle(x+10, 130, x-30, 150, x+50, 150);
  triangle(x, 150, x+20, 150, x+10, 180);

  let holeY = [90, 115];
  let holeX = [15, 5];
  let holeDir = [1, -1];
  for (let i = 0; i < holeX.length; i++) {
    Hole(x + holeX[i], holeY[i], 0, holeDir[i], WormM, 1);
  } //copy holes+worms
}

function Hole(x, y, angle, dir, WormM, wormSize) {
  push();
  translate(x, y);
  rotate(radians(angle));

  fill("#87c195");
  ellipse(dir*(10+WormM), 0, 20*wormSize, 5*wormSize);
  //control the worm from hole -> pigeon -> disappear
  blendMode(MULTIPLY);
  fill("#d39467");
  ellipse(0, 0, 10, 15);
  blendMode(BLEND);
  pop();
}

function Pigeon(x, y, angle) {
  push();
  translate(x, y);
  rotate(radians(angle));
  stroke("#424580");
  strokeWeight(2);
  line(5, 10, 0, 20);
  line(-5, 20, 5, 20);
  line(-20, -5, -25, -5);
  noStroke();
  fill("#cebbde");
  ellipse(5, 5, 35, 25);
  ellipse(-10, -10, 25, 20);
  stroke("#cebbde");
  strokeWeight(5);
  line(20, 10, 35, 20);
  pop();
}

function Eat(x, y, angle) {
  push();
  translate(x, y);
  rotate(radians(angle));
  fill("#87c195");
  ellipse(-25, -5, 20, 5);
  pop();
}
//Leg Part
