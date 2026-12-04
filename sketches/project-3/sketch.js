function setup() {
  createCanvas(600, 600).parent('sketch-holder'); // show the canvas inside this page 
  strokeCap(SQUARE);    
  strokeJoin(MITER);      
}

function draw() {
  background("#050505");  
  translate(width / 2, height / 2 - 20); 

  //Current Time
  let m = minute();      
  let hr = hour();        
  let s = second();       
  
  // 1-sec animation progress
  let msProgress = new Date().getMilliseconds() / 1000.0; 

  let spacing = map(m, 0, 59, 4, 12);

  let pts = [];          
  let cx = 0, cy = 0;     
  pts.push(createVector(cx, cy));

  let stepLength = 1;     
  let state = 0;         

  // Calculate 60 spiral points
  for (let i = 1; i <= 60; i++) {
    if (state === 0) cx += spacing * stepLength;
    else if (state === 1) cy += spacing * stepLength;
    else if (state === 2) cx -= spacing * stepLength;
    else if (state === 3) cy -= spacing * stepLength;

    pts.push(createVector(cx, cy));

    if (state === 1 || state === 3) stepLength++;
    state = (state + 1) % 4;
  }

  // 1. 전Background guideline
  noFill();
  stroke(240, 248, 234, 30);
  strokeWeight(2);
  beginShape();
  for (let i = 0; i < 60; i++) vertex(pts[i].x, pts[i].y);
  endShape();

  // 2. Seconds main line
  for (let i = 0; i < 60; i++) {
    if (i < s) {
      // Past seconds
      stroke("#F0F8EA");
      strokeWeight(4);
      line(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
      
    } else if (i === s) {
      // Current second
      stroke("#F0F66E"); 
      strokeWeight(4);
      
      // Smooth line movement
      let currentX = lerp(pts[i].x, pts[i + 1].x, msProgress);
      let currentY = lerp(pts[i].y, pts[i + 1].y, msProgress);
      line(pts[i].x, pts[i].y, currentX, currentY);

      // head
      fill("#F0F66E");
      noStroke();
      rectMode(CENTER);
      rect(currentX, currentY, 12, 12); 
    }
  }

  // 3. Bottom UI (Hour/Minute)
  
  // [Top] Hour (12-hour format)
  let hLights = hr % 12;
  if (hLights === 0) hLights = 12; 
  
  let hBoxSize = 14, hGap = 8;
  let hTotalW = (hBoxSize * 12) + (hGap * 11);
  let hStartX = -hTotalW / 2 + hBoxSize / 2;
  let hY = 240; 

  for (let i = 0; i < 12; i++) {
    stroke("#F0F8EA"); 
    strokeWeight(2.5);
    if (i < hLights) fill("#F0F66E"); // Active hours
    else noFill();                    // Inactive hours
    rect(hStartX + i * (hBoxSize + hGap), hY, hBoxSize, hBoxSize);
  }

  // [Bottom] Minute (6 blocks)
  let tens = floor(m / 10); // Tens digit
  let ones = m % 10;        //  Ones digit
  
  let mBoxSize = 18, mGap = 12;
  let mTotalW = (mBoxSize * 6) + (mGap * 5);
  let mStartX = -mTotalW / 2 + mBoxSize / 2;
  let mY = 275; 

  let romanNumerals = ["", "I", "II", "III", "IV", "V"]; // Roman numerals

  for (let i = 0; i < 6; i++) {
    let bx = mStartX + i * (mBoxSize + mGap);
    
    stroke("#F0F8EA"); 
    strokeWeight(2.5);

    if (i === tens) fill("#F0F66E"); // Active block
    else noFill(); 
    
    rect(bx, mY, mBoxSize, mBoxSize);

    if (i === tens) {
      // 1-min digit (engraved)
      push();
      fill("#050505"); 
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(14);
      textStyle(BOLD);
      text(ones, bx, mY + 1); 
      pop();
    }

    if (i > 0) {
      // Roman numerals 
      push();
      fill("#F0F8EA"); 
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(10);
      textStyle(NORMAL);
      text(romanNumerals[i], bx, mY + 22); 
      pop();
    }
  }
}