// 0: Game Over
// Scene 1 Play
// Scene 2 Play
// Scene 3 Play

// Asset files live in this folder; paths are relative to project-7.html
const ASSETS = 'sketches/project-7/';

let sceneState = 10; 
let player;
let enemies = [];
let waves = [];
let bullets = []; 
let pencils = []; 
let particles = []; 
let ticket = null;

// clear effect
let clearFlashAlpha = 0;
let clearRingRadius = 0;
let clearRingActive = false;

let killCount = 0;
let targetKills = 35; 

let scene3StartTime = 0; 
let lastSurvivalTime = 0; 
let highScore = 0;        
let diedInScene = 1; 

// bgm
let bgm1, bgm2, bgm3;

// image
let imgPlayer1, imgPlayer2, imgPlayer3;
let imgPencil;
let imgS1Mon1, imgS1Mon2;
let imgS2Mon1, imgS2Mon2;
let imgS3Mon1, imgS3Mon2;
let bgScene1, bgScene2, bgScene3;

async function setup() {
  createCanvas(600, 400).parent('sketch-holder'); // show the canvas inside this page
  imageMode(CENTER); 
  
  // 0. BGM load
  
  bgm1 = new Audio(ASSETS + 'bgm1.mp3');
  bgm2 = new Audio(ASSETS + 'bgm2.mp3');
  bgm3 = new Audio(ASSETS + 'bgm3.mp3');
  
  [bgm1, bgm2, bgm3].forEach(bgm => {
    bgm.loop = true;
    bgm.volume = 0.5; //(0.0 ~ 1.0)
  });

  // 1. Character load
  imgPlayer1 = await loadImage(ASSETS + 'main-character-1.png');
  imgPlayer2 = await loadImage(ASSETS + 'main-character-2.png');
  imgPlayer3 = await loadImage(ASSETS + 'main-character-3.png');
  
  // 2. Weapon load
  imgPencil = await loadImage(ASSETS + 'pencil.png');
  
  // 3. Monster load
  imgS1Mon1 = await loadImage(ASSETS + 's1-monster-1.png');
  imgS1Mon2 = await loadImage(ASSETS + 's1-monster-2.png');
  
  imgS2Mon1 = await loadImage(ASSETS + 's2-monster-1.png');
  imgS2Mon2 = await loadImage(ASSETS + 's2-monster-2.png');
  
  imgS3Mon1 = await loadImage(ASSETS + 's3-monster-1.png');
  imgS3Mon2 = await loadImage(ASSETS + 's3-monster-2.png');

  // 4. Background load
  bgScene1 = await loadImage(ASSETS + 'background1.png'); 
  bgScene2 = await loadImage(ASSETS + 'background2.png'); 
  bgScene3 = await loadImage(ASSETS + 'background3.png'); 

  player = new Player(width / 2, height / 2);
}

function stopAllBGM() {
  [bgm1, bgm2, bgm3].forEach(bgm => {
    if (bgm) {
      bgm.pause();
      bgm.currentTime = 0;
    }
  });
}

function playStageBGM(stageNum) {
  stopAllBGM();
  if (stageNum === 1 && bgm1) bgm1.play().catch(e => console.log(e));
  else if (stageNum === 2 && bgm2) bgm2.play().catch(e => console.log(e));
  else if (stageNum === 3 && bgm3) bgm3.play().catch(e => console.log(e));
}

function draw() {
  if (!player) return;

  switch (sceneState) {
    case 0: playGameOver(); break;
    case 10: drawTitleScreen("KOREA", "The Beatmaker"); break;
    case 20: drawTitleScreen("SEATTLE", "The Canvas Dungeon"); break;
    case 30: drawTitleScreen("NEW YORK", "Survival of the Creator"); break;
    case 1: playScene1(); break;
    case 2: playScene2(); break;
    case 3: playScene3(); break;
  }
}

function keyPressed() {
  if (sceneState === 0 && (key === 'r' || key === 'R')) {
    if (diedInScene === 3) transitionTo(30);
    else transitionTo(10);
  }
  
  if (key === 'a' || key === 'A') {
    if (sceneState === 10) transitionTo(1);
    else if (sceneState === 20) transitionTo(2);
    else if (sceneState === 30) transitionTo(3);
  }
}

function transitionTo(nextState) {
  sceneState = nextState;
  enemies = []; waves = []; bullets = []; pencils = []; particles = [];
  ticket = null; killCount = 0;
  clearFlashAlpha = 0;
  clearRingActive = false;
  
  player.x = width / 2; 
  player.y = height / 2;
  
  if (nextState === 1) { 
    player.lives = 3; targetKills = 35; 
    playStageBGM(1); 
  } 
  else if (nextState === 2) { 
    player.lives = 3; targetKills = 50; 
    playStageBGM(2); 
  } 
  else if (nextState === 3) { 
    player.lives = 3; scene3StartTime = millis(); 
    playStageBGM(3); 
  }
  else {
    stopAllBGM(); 
  }
}

function drawTitleScreen(title, subtitle) {
  background(20);
  fill(255); textAlign(CENTER, CENTER);
  textSize(50); text(title, width / 2, height / 2 - 20);
  textSize(20); fill(200); text(subtitle, width / 2, height / 2 + 30);
  if (frameCount % 60 < 30) {
    fill(255, 255, 0); textSize(16); text("Press 'A' to Start", width / 2, height - 50);
  }
}

// clear effect
function triggerClearEffect() {
  for (let e of enemies) {
    for (let i = 0; i < 12; i++) {
      particles.push(new Particle(e.x, e.y, color(255, random(150, 255), random(50, 150))));
    }
  }
  for (let i = 0; i < 25; i++) {
    particles.push(new Particle(width / 2, height / 2 - 50, color(255, 215, 0)));
  }
  clearFlashAlpha = 180;
  clearRingRadius = 10;
  clearRingActive = true;
}

// 
function updateAndDrawClearEffects() {
  if (clearRingActive) {
    noFill();
    stroke(255, 215, 0, map(clearRingRadius, 10, 400, 255, 0));
    strokeWeight(4);
    circle(player.x, player.y, clearRingRadius * 2);
    clearRingRadius += 12;
    if (clearRingRadius > 400) clearRingActive = false;
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();
    if (particles[i].isDead()) particles.splice(i, 1);
  }

  if (clearFlashAlpha > 0) {
    noStroke();
    fill(255, 255, 255, clearFlashAlpha);
    rectMode(CORNER);
    rect(0, 0, width, height);
    clearFlashAlpha -= 10;
  }
}

// Scene 1 Korea

function playScene1() {
  if (bgScene1) image(bgScene1, width / 2, height / 2, width, height);
  else background(50, 40, 70); 
  
  player.update();
  player.display(true);

  if (frameCount % 60 === 0 && ticket === null) {
    waves.push(new Wave(player.x, player.y, player.dirX, player.dirY));
  }
  updateWavesAndEnemies();

  let spawnInterval = max(15, 50 - killCount); 
  if (frameCount % spawnInterval === 0 && killCount < targetKills && ticket === null) {
    let spawnAmount = (killCount > 20) ? 2 : 1; 
    for (let s = 0; s < spawnAmount; s++) {
      let type = random(1) < 0.7 ? 1 : 2; 
      enemies.push(new Enemy(type, 1.0)); 
    }
  }

  checkPlayerHit(1);
  
  if (killCount >= targetKills && ticket === null) {
    triggerClearEffect();
    enemies = []; waves = [];
    ticket = new Item(width / 2, height / 2 - 50); 
  }
  if (ticket !== null) {
    ticket.display();
    if (ticket.checkCollision(player)) transitionTo(20); 
  }
  
  updateAndDrawClearEffects();
  drawUI(1); 
}

// Scene 2 Seattle

function playScene2() {
  if (bgScene2) image(bgScene2, width / 2, height / 2, width, height);
  else background(40, 60, 90);
  
  player.update();
  player.display(true);

  if (frameCount % 60 === 0 && ticket === null) {
    waves.push(new Wave(player.x, player.y, player.dirX, player.dirY));
  }
  
  if (frameCount % 300 === 0 && ticket === null) {
    let sortedEnemies = [...enemies].sort((a, b) => dist(player.x, player.y, a.x, a.y) - dist(player.x, player.y, b.x, b.y));
    if (sortedEnemies.length > 0) {
      pencils.push(new Pencil(player.x, player.y - 10, sortedEnemies[0]));
      if (sortedEnemies.length > 1) pencils.push(new Pencil(player.x, player.y + 10, sortedEnemies[1]));
      else pencils.push(new Pencil(player.x, player.y + 10, sortedEnemies[0]));
    }
  }

  updateWavesAndEnemies();
  
  for (let i = pencils.length - 1; i >= 0; i--) {
    pencils[i].update(enemies); 
    pencils[i].display();
    let hit = false;
    for (let j = enemies.length - 1; j >= 0; j--) {
      if (pencils[i].hits(enemies[j])) {
        enemies[j].takeDamage();
        if (enemies[j].hp <= 0) { enemies.splice(j, 1); killCount++; }
        hit = true; break; 
      }
    }
    if (hit || pencils[i].isDead()) pencils.splice(i, 1);
  }

  let spawnInterval = max(10, 40 - floor(killCount * 0.8));
  if (frameCount % spawnInterval === 0 && killCount < targetKills && ticket === null) {
    let spawnAmount = 1;
    if (killCount > 35) spawnAmount = 3;
    else if (killCount > 15) spawnAmount = 2;
    for (let s = 0; s < spawnAmount; s++) {
      let type = random(1) < 0.5 ? 1 : 2; 
      enemies.push(new Enemy(type, 1.2)); 
    }
  }

  checkPlayerHit(2);
  
  if (killCount >= targetKills && ticket === null) {
    triggerClearEffect();
    enemies = []; waves = []; pencils = [];
    ticket = new Item(width / 2, height / 2 - 50); 
  }
  if (ticket !== null) {
    ticket.display();
    if (ticket.checkCollision(player)) transitionTo(30); 
  }
  
  updateAndDrawClearEffects();
  drawUI(2); 
}

// Scene 3 NYC

function playScene3() {
  if (bgScene3) image(bgScene3, width / 2, height / 2, width, height);
  else background(80, 20, 20);

  player.update();
  player.display(false); 

  let currentSurvivalTime = (millis() - scene3StartTime) / 1000;
  let irregularInterval = max(12, 45 - floor(currentSurvivalTime));
  if (frameCount % irregularInterval === 0) spawnBullet(false); 
  if (frameCount % 90 === 0) spawnBullet(true);
  if (frameCount % 240 === 0) spawnBulletCircle();
  
  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].update();
    bullets[i].display();
    if (bullets[i].checkCollision(player)) {
      player.takeDamage();
      bullets.splice(i, 1); 
    } else if (bullets[i].isOffScreen()) {
      bullets.splice(i, 1);
    }
  }

  if (player.lives <= 0) {
    diedInScene = 3; 
    lastSurvivalTime = parseFloat(currentSurvivalTime.toFixed(1));
    if (lastSurvivalTime > highScore) highScore = lastSurvivalTime;
    stopAllBGM(); 
    sceneState = 0; 
  }
  
  fill(255); textSize(20); textAlign(CENTER, TOP);
  text("SURVIVE!", width / 2, 15);
  textSize(16); textAlign(LEFT, TOP);
  text("Time: " + currentSurvivalTime.toFixed(1) + " sec", 15, 15);
  
  if (highScore > 0) {
    textAlign(RIGHT, TOP); fill(255, 215, 0);
    text("Best: " + highScore.toFixed(1) + "s", width - 15, 15);
  }
  drawLives();
}


function spawnBullet(isTargeted) {
  let r = floor(random(4));
  let bx, by;
  if (r === 0) { bx = random(width); by = -20; }
  else if (r === 1) { bx = random(width); by = height + 20; }
  else if (r === 2) { bx = -20; by = random(height); }
  else { bx = width + 20; by = random(height); }

  let angle, speed;
  if (isTargeted) { angle = atan2(player.y - by, player.x - bx); speed = 4.0; } 
  else { angle = atan2(player.y - by, player.x - bx) + random(-0.3, 0.3); speed = random(1.5, 3.5); }
  bullets.push(new Bullet(bx, by, cos(angle) * speed, sin(angle) * speed));
}

function spawnBulletCircle() {
  for(let i=0; i<8; i++) {
    let angle = (TWO_PI / 8) * i;
    let bx = width/2 + cos(angle) * 400; 
    let by = height/2 + sin(angle) * 400;
    let vAngle = atan2(height/2 - by, width/2 - bx); 
    bullets.push(new Bullet(bx, by, cos(vAngle) * 3, sin(vAngle) * 3));
  }
}

function drawUI(sceneNum) {
  fill(255); textSize(16); textAlign(LEFT, TOP);
  text("Scene " + sceneNum + " | Kills: " + killCount + " / " + targetKills, 15, 15);
  drawLives();
}

function drawLives() {
  fill(255, 50, 50); noStroke();
  for (let i = 0; i < player.lives; i++) circle(25 + i * 20, 45, 12);
}

function updateWavesAndEnemies() {
  for (let i = waves.length - 1; i >= 0; i--) {
    waves[i].update();
    waves[i].display();
    for (let j = enemies.length - 1; j >= 0; j--) {
      if (waves[i].hits(enemies[j])) {
        enemies[j].takeDamage();
        if (enemies[j].hp <= 0) { enemies.splice(j, 1); killCount++; }
      }
    }
    if (waves[i].isDead()) waves.splice(i, 1);
  }
}

function checkPlayerHit(sceneNum) {
  for (let i = enemies.length - 1; i >= 0; i--) {
    enemies[i].update(player.x, player.y);
    enemies[i].display();
    if (player.checkHit(enemies[i])) player.takeDamage();
  }
  if (player.lives <= 0) { 
    diedInScene = sceneNum; 
    stopAllBGM(); 
    sceneState = 0; 
  }
}

function playGameOver() {
  background(0); fill(255, 50, 50); textAlign(CENTER, CENTER);
  textSize(50); text("GAME OVER", width / 2, height / 2 - 40);
  
  fill(255); textSize(20);
  if (diedInScene === 3) {
    text("Time: " + lastSurvivalTime.toFixed(1) + " sec", width / 2, height / 2 + 10);
    fill(255, 215, 0); 
    text("High Score: " + highScore.toFixed(1) + " sec", width / 2, height / 2 + 40);
    fill(255, 255, 0); textSize(16);
    text("Press 'R' to Retry New York", width / 2, height / 2 + 85);
  } else {
    text("You didn't survive the semester...", width / 2, height / 2 + 20);
    fill(255, 255, 0); textSize(16);
    text("Press 'R' to Restart", width / 2, height / 2 + 70);
  }
}

// CLASSES

class Particle {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    let angle = random(TWO_PI);
    let speed = random(1.5, 5);
    this.vx = cos(angle) * speed;
    this.vy = sin(angle) * speed;
    this.size = random(4, 8);
    this.col = col;
    this.alpha = 255;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.94;
    this.vy *= 0.94;
    this.alpha -= 8;
  }
  display() {
    noStroke();
    fill(red(this.col), green(this.col), blue(this.col), this.alpha);
    rectMode(CENTER);
    rect(this.x, this.y, this.size, this.size);
  }
  isDead() {
    return this.alpha <= 0;
  }
}

class Player {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.size = 12; 
    this.speed = 2.2; this.dirX = 1; this.dirY = 0;
    this.lives = 3; this.invincibilityTimer = 0; 
    this.diagTimer = 0; this.lastDiagX = 1; this.lastDiagY = 0;
  }
  update() {
    let movingX = 0; let movingY = 0;
    if (keyIsDown(LEFT_ARROW)) movingX = -1;
    if (keyIsDown(RIGHT_ARROW)) movingX = 1;
    if (keyIsDown(UP_ARROW)) movingY = -1;
    if (keyIsDown(DOWN_ARROW)) movingY = 1;

    if (movingX !== 0 && movingY !== 0) {
      let len = sqrt(movingX * movingX + movingY * movingY);
      movingX /= len; movingY /= len;
      this.lastDiagX = movingX; this.lastDiagY = movingY;
      this.diagTimer = 10; 
    }
    this.x += movingX * this.speed; this.y += movingY * this.speed;

    if (movingX !== 0 || movingY !== 0) {
      if (this.diagTimer > 0 && (movingX === 0 || movingY === 0)) {
        this.dirX = this.lastDiagX; this.dirY = this.lastDiagY;
      } else {
        this.dirX = movingX; this.dirY = movingY;
      }
    }
    if (this.diagTimer > 0) this.diagTimer--;
    this.x = constrain(this.x, this.size / 2, width - this.size / 2);
    this.y = constrain(this.y, this.size / 2, height - this.size / 2);
    if (this.invincibilityTimer > 0) this.invincibilityTimer--;
  }
  checkHit(enemy) { return dist(this.x, this.y, enemy.x, enemy.y) < (this.size / 2 + enemy.size / 2); }
  takeDamage() {
    if (this.invincibilityTimer === 0) { this.lives -= 1; this.invincibilityTimer = 60; }
  }
  
  display(showAim) {
    if (this.invincibilityTimer > 0 && frameCount % 6 < 3) tint(255, 0, 0); 
    else noTint(); 
    
    let imgSize = 28; 
    if (sceneState === 1 && imgPlayer1) image(imgPlayer1, this.x, this.y, imgSize, imgSize);
    else if (sceneState === 2 && imgPlayer2) image(imgPlayer2, this.x, this.y, imgSize, imgSize);
    else if (sceneState === 3 && imgPlayer3) image(imgPlayer3, this.x, this.y, imgSize, imgSize);
    
    noTint();
    
    if (showAim && sceneState !== 3) {
      push();
      stroke(255, 255, 255, 120); 
      strokeWeight(2);
      drawingContext.setLineDash([4, 4]); 
      
      let targetX = this.x + this.dirX * 25;
      let targetY = this.y + this.dirY * 25;
      line(this.x, this.y, targetX, targetY);
      
      drawingContext.setLineDash([]); 
      translate(targetX, targetY);
      rotate(atan2(this.dirY, this.dirX));
      fill(255, 255, 255, 150);
      noStroke();
      triangle(0, -4, 6, 0, 0, 4);
      pop();
    }
  }
}

class Wave {
  constructor(x, y, dirX, dirY) {
    this.x = x; this.y = y; this.dirX = dirX; this.dirY = dirY;
    this.baseAngle = atan2(dirY, dirX); 
    this.speed = 3.5; this.radius = 20; this.life = 60; 
    this.hitEnemies = []; 
  }
  update() { this.x += this.dirX * this.speed; this.y += this.dirY * this.speed; this.radius += 0.5; this.life--; }
  display() {
    fill(0, 255, 255, 150); noStroke(); 
    arc(this.x, this.y, this.radius * 2, this.radius * 2, this.baseAngle - PI/4, this.baseAngle + PI/4, PIE);
  }
  hits(enemy) {
    if (this.hitEnemies.includes(enemy)) return false;
    let d = dist(this.x, this.y, enemy.x, enemy.y);
    if (d < this.radius + enemy.size / 2) {
      let angleToEnemy = atan2(enemy.y - this.y, enemy.x - this.x);
      let diff = angleToEnemy - this.baseAngle;
      while (diff < -PI) diff += TWO_PI; while (diff > PI) diff -= TWO_PI;
      if (abs(diff) < PI / 4) { this.hitEnemies.push(enemy); return true; }
    }
    return false;
  }
  isDead() { return this.life <= 0 || (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50); }
}

class Pencil {
  constructor(x, y, targetEnemy) {
    this.x = x; this.y = y;
    this.target = targetEnemy;
    this.speed = 3.0; 
    this.angle = 0;
    this.w = 16; this.h = 4;
    this.life = 180; 
  }
  update(currentEnemies) {
    if (!this.target || this.target.hp <= 0 || !currentEnemies.includes(this.target)) {
      let nearest = null; let record = Infinity;
      for (let e of currentEnemies) {
        let d = dist(this.x, this.y, e.x, e.y);
        if (d < record) { record = d; nearest = e; }
      }
      this.target = nearest;
    }
    if (this.target) this.angle = atan2(this.target.y - this.y, this.target.x - this.x);
    this.x += cos(this.angle) * this.speed; 
    this.y += sin(this.angle) * this.speed;
    this.life--;
  }
  
  display() {
    push();
    translate(this.x, this.y); 
    rotate(this.angle);
    rotate(PI / 4); 
    if (imgPencil) image(imgPencil, 0, 0, 30, 30);
    pop();
  }
  hits(enemy) { return dist(this.x, this.y, enemy.x, enemy.y) < (this.w / 2 + enemy.size / 2); }
  isDead() { return this.life <= 0 || (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50); }
}

class Enemy {
  constructor(type, speedMultiplier) {
    let r = floor(random(4));
    if (r === 0) { this.x = random(width); this.y = -30; } 
    else if (r === 1) { this.x = random(width); this.y = height + 30; } 
    else if (r === 2) { this.x = -30; this.y = random(height); } 
    else { this.x = width + 30; this.y = random(height); } 
    
    this.type = type; this.hitTimer = 0; 
    if (this.type === 1) {
      this.size = 12; 
      this.speed = random(0.3, 0.6) * speedMultiplier; 
      this.hp = 1; 
    } else {
      this.size = 16; 
      this.speed = random(0.15, 0.3) * speedMultiplier; 
      this.hp = 2; 
    }
  }
  update(targetX, targetY) {
    let angle = atan2(targetY - this.y, targetX - this.x);
    this.x += cos(angle) * this.speed; this.y += sin(angle) * this.speed;
    if (this.hitTimer > 0) this.hitTimer--;
  }
  takeDamage() { this.hp--; this.hitTimer = 10; }
  
  display() {
    if (this.hitTimer > 0) tint(255, 100, 100); 
    else noTint();
    
    let imgSize = this.size * 2.5; 
    if (sceneState === 1) {
      if (this.type === 1 && imgS1Mon1) image(imgS1Mon1, this.x, this.y, imgSize, imgSize);
      else if (imgS1Mon2) image(imgS1Mon2, this.x, this.y, imgSize, imgSize);
    } else if (sceneState === 2) {
      if (this.type === 1 && imgS2Mon1) image(imgS2Mon1, this.x, this.y, imgSize, imgSize);
      else if (imgS2Mon2) image(imgS2Mon2, this.x, this.y, imgSize, imgSize);
    }
    
    noTint();
  }
}

class Bullet {
  constructor(startX, startY, vx, vy) {
    this.x = startX; this.y = startY; this.vx = vx; this.vy = vy; 
    this.size = 14; 
    this.type = random(1) < 0.5 ? 1 : 2; 
  }
  update() { this.x += this.vx; this.y += this.vy; }
  
  display() { 
    let imgSize = 35;
    if (this.type === 1 && imgS3Mon1) image(imgS3Mon1, this.x, this.y, imgSize, imgSize);
    else if (imgS3Mon2) image(imgS3Mon2, this.x, this.y, imgSize, imgSize);
  }
  checkCollision(player) { return dist(this.x, this.y, player.x, player.y) < (this.size / 2 + player.size / 2); }
  isOffScreen() { return (this.x < -100 || this.x > width + 100 || this.y < -100 || this.y > height + 100); }
}

class Item {
  constructor(x, y) { this.x = x; this.y = y; this.size = 20; }
  display() {
    fill(255, 215, 0); noStroke(); rectMode(CENTER); rect(this.x, this.y, this.size, this.size / 2);
    fill(0); textSize(8); textAlign(CENTER, CENTER); text("TICKET", this.x, this.y);
  }
  checkCollision(player) { return dist(this.x, this.y, player.x, player.y) < (this.size / 2 + player.size / 2); }
}