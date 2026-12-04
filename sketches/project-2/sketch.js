// 1.colors
let cols = [
  "#ff00aa", "#778da9", "#7b3f8c", "#ffb6c1", "#ffe5ec",
  "#604958", "#84a98c", "#f5ff90", "#00fff7", "#e30000",
  "#ff9a00", "#00ff00", "#0000ff", "#8a2be2", "#ff1493",
  "#00ced1", "#ff4500", "#2e8b57", "#ffd700", "#4b0082"
];
let faceColorIndex = 0; // Index of the current face color
let markOn = false;     // Toggle status for the exclamation mark

function setup() {
  createCanvas(600, 600).parent('sketch-holder'); // show the canvas inside this page 
  // Select a random color
  faceColorIndex = int(random(cols.length)); 
}

function draw() {
  background(240); // Set background color to light gray

  // 2.  Calculate elliptical face using mouse position
  // Width increases on Y-axis movement
  let faceW = map(mouseY, 0, 600, 300, 550); 
  // Height increases on X-axis movement
  let faceH = map(mouseX, 0, 600, 300, 550); 

  //  Feature size changes based on mouse Y-axis
  let eyeSize = map(mouseY, 0, 600, 40, 230); 
  let mouthW = map(mouseY, 0, 600, 40, 250);

  // 3. Draw the base of the face
  fill(cols[faceColorIndex]); //  Fill with randomly selected color
  stroke(0);                  //  Black stroke
  strokeWeight(3);            //  Stroke weight 3
  ellipse(300, 300, faceW, faceH); //  Elliptical face

  // 4.  Calculate feature positions proportional to face ratio
  //  | Keeps eyes and mouth inside the face when it stretches
  let eyeOffsetX = faceW * 0.22; 
  let eyeY = 300 - (faceH * 0.08); 
  let mouthY = 300 + (faceH * 0.25); 

  //  eye whites
  fill(255);
  stroke(0);
  strokeWeight(3);
  circle(300 - eyeOffsetX, eyeY, eyeSize); //  Left eye
  circle(300 + eyeOffsetX, eyeY, eyeSize); //  Right eye

  // pupils
  fill(0);
  noStroke();
  circle(300 - eyeOffsetX, eyeY, eyeSize * 0.4); //  Left pupil
  circle(300 + eyeOffsetX, eyeY, eyeSize * 0.4); //  Right pupil

  // 5. mouth
  fill(0);
  stroke(0);
  strokeWeight(3);
  rectMode(CENTER); 
  
  rect(300, mouthY, mouthW, faceH * 0.1, 20); 

  // 6. !
  push(); 
  translate(500, 100); 

  // 'l' key input
  if (markOn) {
    fill(255, 255, 0); //  ON: Bright yellow
    stroke(255, 200, 0);
  } else {
    fill(180); // OFF: Gray
    stroke(100);
  }
  strokeWeight(3);
  
  // !
  rectMode(CENTER);
  rect(0, -15, 25, 60, 10); 
  
  
  circle(0, 35, 25); 
  pop(); 
}

// 7. Mouse click event
function mousePressed() {
  
  faceColorIndex = int(random(cols.length));
}

// 8. Keyboard event
function keyPressed() {
  
  if (key === 'l' || key === 'L') { 
    markOn = !markOn; 
  }
}