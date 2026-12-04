function setup() {
  createCanvas(600, 600).parent('sketch-holder'); // show the canvas inside this page 
  noStroke(); 
}

function draw() {
  background("#0A0A0A"); 

  let cubeW = 20;  // Cube width half
  let cubeH = 10;  // Cube top height half
  let cubeZ = 20;  // Cube depth/height

  // Loops to fill the canvas
  for (let y = -2; y <= 22; y++) {
    let drawY = y * (cubeH + cubeZ);
    
    for (let x = -2; x <= 16; x++) {
      let drawX = x * (cubeW * 2) + ((y % 2 === 0) ? cubeW : 0);
      
      // wave effect
      let d = dist(drawX, drawY, width / 2, height / 2);
      let wave = sin(frameCount * 0.05 - d * 0.015);
      
      let cTop, cLeft, cRight;

      // animation and illusion
      // Flips the highlight and shadow 
      if (wave > 0) {
        // Popping out
        cTop = color("#FFFFFF");    
        cLeft = color("#888888");  
        cRight = color("#1E1E1E"); 
      } else {
        // Caving in
        cTop = color("#1E1E1E");    
        cLeft = color("#888888");   
        cRight = color("#FFFFFF");  
      }

      //  Apply neon colors every 3 steps
      if ((x + y) % 3 === 0) {
        if (wave > 0) {
          cTop = color("#00FFCC"); // Neon Cyan
        } else {
          cTop = color("#FF0066"); // Neon Pink
        }
      }

      // Scale the cubes based on the wave to enhance the movement
      let scaleMult = map(abs(wave), 0, 1, 0.4, 1.05);

      drawIsoCube(
        drawX, drawY, 
        cubeW * scaleMult, cubeH * scaleMult, cubeZ * scaleMult, 
        cTop, cLeft, cRight
      );
    }
  }
}

// Helper Function- 3D cube

function drawIsoCube(cx, cy, w, h, z, cTop, cLeft, cRight) {
  // Top face
  fill(cTop);
  beginShape();
  vertex(cx, cy);
  vertex(cx + w, cy + h);
  vertex(cx, cy + h * 2);
  vertex(cx - w, cy + h);
  endShape(CLOSE);

  // Left face
  fill(cLeft);
  beginShape();
  vertex(cx - w, cy + h);
  vertex(cx, cy + h * 2);
  vertex(cx, cy + h * 2 + z);
  vertex(cx - w, cy + h + z);
  endShape(CLOSE);

  // Right face
  fill(cRight);
  beginShape();
  vertex(cx, cy + h * 2);
  vertex(cx + w, cy + h);
  vertex(cx + w, cy + h + z);
  vertex(cx, cy + h * 2 + z);
  endShape(CLOSE);
}