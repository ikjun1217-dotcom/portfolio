function setup() {
  createCanvas(400, 400).parent('sketch-holder'); // show the canvas inside this page 
}

function draw() {
  blendMode(BLEND); 

  // 1. Sky 
  background(80, 150, 220); 

  // 2. Mt. Rainier
  noStroke(); 
  fill(120, 130, 150); 
  triangle(-50, 300, 200, 80, 450, 300); 
  
  fill(255, 255, 255); 
  triangle(110, 160, 200, 80, 290, 160); 

  // 3. Field and Road
  fill(90, 150, 70); 
  rect(0, 240, 400, 160); 

  fill(100, 100, 100); 
  quad(170, 240, 230, 240, 350, 400, 50, 400); 

  fill(255, 200, 0); 
  quad(198, 240, 202, 240, 210, 400, 190, 400); 

  // Animation
  
  let moveLeft = (frameCount * 1.5) % 200;  
  let moveRight = ((frameCount * 1.5) + 100) % 200; 

  // 4. Left Tree (Moving forward)
  push(); 
  
  translate(170 - moveLeft, 250 + (moveLeft * 0.8)); 
  rotate(radians(-5)); 
  
  scale(0.3 + (moveLeft / 100)); 
  
  fill(60, 40, 20); 
  rect(-10, 0, 20, 50); 
  fill(40, 80, 40); 
  triangle(-40, 10, 0, -50, 40, 10);     
  triangle(-30, -20, 0, -80, 30, -20);   
  triangle(-20, -50, 0, -110, 20, -50);  
  pop(); 


  // 5. Right Tree (Moving forward)
  push(); 
  translate(230 + moveRight, 250 + (moveRight * 0.8)); 
  rotate(radians(3)); 
  scale(0.3 + (moveRight / 100)); 
  
  fill(50, 30, 15);
  rect(-15, 0, 30, 60);
  fill(30, 70, 30);
  triangle(-50, 10, 0, -70, 50, 10);
  triangle(-40, -30, 0, -100, 40, -30);
  triangle(-30, -70, 0, -140, 30, -70);
  pop(); 


  // 6. Sunlight Effect (BlendMode)
  blendMode(ADD); 
  
  noStroke();
  fill(255, 150, 50, 15); 
  circle(200, 120, 350);
  fill(255, 200, 100, 25); 
  circle(200, 120, 200);
  fill(255, 240, 150, 50); 
  circle(200, 120, 100);
  fill(255, 255, 255, 150); 
  circle(200, 120, 50);
  
  fill(255, 220, 150, 40); 
  circle(160, 160, 30);
  fill(200, 255, 150, 30); 
  circle(120, 200, 15);
  fill(255, 255, 255, 20); 
  circle(80, 240, 60);
}