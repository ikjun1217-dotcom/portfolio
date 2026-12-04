// tft History
let tftData = [
  // oct 16
  [1, 1], [1, 6], [1, 2], [1, 8], [1, 4], 
  // oct 17
  [2, 7], [2, 3], [2, 8], [2, 8], [2, 6], 
  // oct 18
  [3, 1], [3, 2], [3, 5], [3, 7],         
  // oct 19
  [4, 8], [4, 1], [4, 3], [4, 4], [4, 6], 
  // oct 20
  [5, 1], [5, 2], [5, 5], [5, 7],         
  // oct 21
  [6, 8], [6, 1], [6, 3], [6, 6],         
  // oct 22
  [7, 2], [7, 4], [7, 8], [7, 5]          
];

function setup() {
  createCanvas(800, 800).parent('sketch-holder'); // show the canvas inside this page
  angleMode(DEGREES);
  textAlign(CENTER, CENTER);
}

function draw() {
  background("#12121A");
  
  translate(width / 2, height / 2); 

  let totalDays = 7;
  let anglePerDay = 360 / totalDays; 

  // 1. Splitting the Date 
  for (let d = 1; d <= totalDays; d++) {
    let startAngle = (d - 1) * anglePerDay - 90; 
    
    // lines from the center
    stroke(255, 30);
    strokeWeight(1);
    line(0, 0, 350 * cos(startAngle), 350 * sin(startAngle));
    
    let midAngle = startAngle + (anglePerDay / 2);
    fill(255, 150);
    noStroke();
    textSize(18); 
    
    
    let dateText = 15 + d; 
    text(dateText, 380 * cos(midAngle), 380 * sin(midAngle)); 
  }

  let allPoints = [];

  // Automatic Calculation of Intervals by Date 
  for (let d = 1; d <= 7; d++) {
    let dayGames = tftData.filter(game => game[0] === d); 
    let numGames = dayGames.length;
    let startAngle = (d - 1) * anglePerDay - 90;
    
    let step = anglePerDay / (numGames + 1);

    for (let j = 0; j < numGames; j++) {
      let rank = dayGames[j][1];
      
      let radius = map(rank, 1, 8, 320, 80); 
      let gameAngle = startAngle + step * (j + 1);
      
      let x = radius * cos(gameAngle);
      let y = radius * sin(gameAngle);
      
      allPoints.push({ x: x, y: y, rank: rank }); 
    }
  }

  // 2. A line connecting all the points to form a path
  noFill();
  stroke(255, 100);
  strokeWeight(2);
  beginShape();
  for (let i = 0; i < allPoints.length; i++) {
    vertex(allPoints[i].x, allPoints[i].y);
  }
  endShape();

  // 3. Placing Points and Animation
  for (let i = 0; i < allPoints.length; i++) {
    let p = allPoints[i];
    let animX = p.x;
    let animY = p.y;
    let nodeSize = map(p.rank, 1, 8, 32, 12); 

    if (p.rank <= 4) {
      fill("#00FFCC"); 
      animX += cos(frameCount * 2 + i) * 3;
      animY += sin(frameCount * 2 + i) * 3;
    } else {
      fill("#FF0055"); 
      animX += random(-2, 2);
      animY += random(-2, 2);
    }

    noStroke();
    circle(animX, animY, nodeSize);

    fill(0);
    textSize(11);
    text(p.rank, animX, animY);
  }
}