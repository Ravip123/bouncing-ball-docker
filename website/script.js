
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const bestDisplay = document.getElementById("best-score");
const livesDisplay = document.getElementById("lives");
const levelDisplay = document.getElementById("level");

const overlay = document.getElementById("game-overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayMessage = document.getElementById("overlay-message");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");

const touchButtons = document.querySelectorAll(".touch-btn");
const touchPauseBtn = document.getElementById("touch-pause");


// Sound engine
let soundEnabled = true;
let audioCtx = null;

// Create sound toggle button
const soundToggleBtn = document.createElement("button");
soundToggleBtn.className = "sound-toggle";
soundToggleBtn.textContent = "🔊 SOUND ON";

document.querySelector(".game-controls").appendChild(soundToggleBtn);

// Update button appearance
function updateSoundButton() {
  soundToggleBtn.textContent = soundEnabled
    ? "🔊 SOUND ON"
    : "🔇 SOUND OFF";
}

// Toggle sound
soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  if (soundEnabled && audioCtx) {
    audioCtx.resume();
  }

  updateSoundButton();
});

function playSound(frequency, duration, type = "sine") {
  if (!soundEnabled) return;

  if (!audioCtx) {
    audioCtx = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(
    frequency,
    audioCtx.currentTime
  );

  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioCtx.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + duration);
}





let width = 0;
let height = 0;

let score = 0;
let lives = 3;
let level = 1;

let gameRunning = false;
let gameOver = false;

let bestScore = Number(localStorage.getItem("bounceBest")) || 0;

bestDisplay.textContent = bestScore;

const keys = {};

const ball = {
  x: 0,
  y: 0,
  radius: 13,
  speed: 4,
  color: "#f97316",
  invulnerable: 0
};

let stars = [];
let obstacles = [];

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();

  width = rect.width;
  height = rect.height;

  canvas.width = width;
  canvas.height = height;

  if (!gameRunning) {
    ball.x = width / 2;
    ball.y = height / 2;
  }
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Keyboard controls
window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (
    ["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
    .includes(key)
  ) {
    event.preventDefault();
  }

  keys[key] = true;

  if (key === " " && !event.repeat) {
    togglePause();
  }
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

// Clear controls when window loses focus
window.addEventListener("blur", () => {
  clearKeys();

  if (gameRunning) {
    pauseGame();
  }
});

function clearKeys() {
  for (const key in keys) {
    keys[key] = false;
  }
}

// Mobile touch controls
touchButtons.forEach((button) => {
  const key = button.dataset.key;

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();

    button.setPointerCapture(event.pointerId);
    keys[key] = true;
  });

  function releaseKey() {
    keys[key] = false;
  }

  button.addEventListener("pointerup", releaseKey);
  button.addEventListener("pointercancel", releaseKey);
  button.addEventListener("lostpointercapture", releaseKey);
});

// Mobile pause button
touchPauseBtn.addEventListener("click", togglePause);

// Random number helper
function random(min, max) {
  return Math.random() * (max - min) + min;
}

// Create stars
function createStars() {
  stars = [];

  for (let i = 0; i < 5; i++) {
    stars.push({
      x: random(35, width - 35),
      y: random(35, height - 35),
      radius: 9,
      collected: false
    });
  }
}

// Create moving obstacles
function createObstacles() {
  obstacles = [];

  for (let i = 0; i < level + 1; i++) {
    obstacles.push({
      x: random(50, width - 80),
      y: random(50, height - 80),
      width: 35,
      height: 35,
      vx: random(1.2, 2) * (Math.random() > 0.5 ? 1 : -1),
      vy: random(1.2, 2) * (Math.random() > 0.5 ? 1 : -1)
    });
  }
}

// Update game information
function updateUI() {
  scoreDisplay.textContent = score;
  livesDisplay.textContent = lives;
  levelDisplay.textContent = level;
  bestDisplay.textContent = bestScore;

  document.getElementById("arena-level").textContent = level;
}

// Start a new game
function startGame() {
     if (audioCtx && audioCtx.state === "suspended") {
     audioCtx.resume();
}
  score = 0;
  lives = 3;
  level = 1;

  clearKeys();

  ball.x = width / 2;
  ball.y = height / 2;
  ball.invulnerable = 0;

  gameOver = false;
  gameRunning = true;

  createStars();
  createObstacles();
  updateUI();

  overlay.style.display = "none";
  startBtn.textContent = "START GAME";
}

startBtn.addEventListener("click", startGame);

// Pause game
function pauseGame() {
  if (!gameRunning) return;

  gameRunning = false;
  clearKeys();

  overlayTitle.textContent = "GAME PAUSED";
  overlayMessage.textContent = "Take a break. Ready to continue?";
  startBtn.textContent = "RESUME";

  overlay.style.display = "flex";
}

// Resume or pause
function togglePause() {
  if (gameOver) return;

  if (gameRunning) {
    pauseGame();
  } else if (overlayTitle.textContent === "GAME PAUSED") {
    gameRunning = true;
    overlay.style.display = "none";
  }
}

// Restart button
resetBtn.addEventListener("click", startGame);

// End game
function endGame() {
  playSound(200, 0.6, "sawtooth");
  gameRunning = false;
  gameOver = true;

  clearKeys();

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("bounceBest", bestScore);
  }

  updateUI();

  overlayTitle.textContent = "GAME OVER!";
  overlayMessage.textContent = `Your score: ${score} | Best: ${bestScore}`;

  startBtn.textContent = "PLAY AGAIN";
  overlay.style.display = "flex";
}

// Collision detection
function checkCollision(a, b) {
  const closestX = Math.max(
    b.x,
    Math.min(a.x, b.x + b.width)
  );

  const closestY = Math.max(
    b.y,
    Math.min(a.y, b.y + b.height)
  );

  const dx = a.x - closestX;
  const dy = a.y - closestY;

  return dx * dx + dy * dy < a.radius * a.radius;
}

// Ball movement
function moveBall() {
  let dx = 0;
  let dy = 0;

  if (keys["arrowleft"] || keys["a"]) dx--;
  if (keys["arrowright"] || keys["d"]) dx++;
  if (keys["arrowup"] || keys["w"]) dy--;
  if (keys["arrowdown"] || keys["s"]) dy++;

  // Normalize diagonal movement
  if (dx !== 0 && dy !== 0) {
    dx *= 0.7071;
    dy *= 0.7071;
  }

  ball.x += dx * ball.speed;
  ball.y += dy * ball.speed;

  // Keep ball inside the game area
  ball.x = Math.max(
    ball.radius,
    Math.min(width - ball.radius, ball.x)
  );

  ball.y = Math.max(
    ball.radius,
    Math.min(height - ball.radius, ball.y)
  );

  if (ball.invulnerable > 0) {
    ball.invulnerable--;
  }
}

// Move obstacles
function moveObstacles() {
  obstacles.forEach(obstacle => {
    obstacle.x += obstacle.vx;
    obstacle.y += obstacle.vy;

    if (
      obstacle.x <= 0 ||
      obstacle.x + obstacle.width >= width
    ) {
      obstacle.vx *= -1;
    }

    if (
      obstacle.y <= 0 ||
      obstacle.y + obstacle.height >= height
    ) {
      obstacle.vy *= -1;
    }

    if (
      ball.invulnerable === 0 &&
      checkCollision(ball, obstacle)
    ) {
      lives--;
      ball.invulnerable = 90;
      playSound(150, 0.25, "sawtooth");

      updateUI();

      if (lives <= 0) {
        endGame();
        return;
      }
    }
  });
}

// Collect stars
function collectStars() {
  stars.forEach(star => {
    if (star.collected) return;

    const dx = ball.x - star.x;
    const dy = ball.y - star.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < ball.radius + star.radius) {
      star.collected = true;
      score += 10;
      playSound(880, 0.15, "sine");

      if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bounceBest", bestScore);
      }

      // Increase difficulty every 100 points
      const newLevel = Math.floor(score / 100) + 1;

      if (newLevel > level) {
        level = newLevel;
	playSound(1100, 0.4, "triangle");

        createObstacles();

        obstacles.forEach(obstacle => {
          obstacle.vx *= 1.15;
          obstacle.vy *= 1.15;
        });
      }

      updateUI();
    }
  });

  // Refill stars when all are collected
  if (stars.every(star => star.collected)) {
    createStars();
  }
}

// Draw ball
function drawBall() {
  if (
    ball.invulnerable > 0 &&
    Math.floor(ball.invulnerable / 6) % 2 === 0
  ) {
    return;
  }

  ctx.beginPath();

  ctx.arc(
    ball.x,
    ball.y,
    ball.radius,
    0,
    Math.PI * 2
  );

  ctx.fillStyle = ball.color;
  ctx.shadowBlur = 20;
  ctx.shadowColor = ball.color;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.closePath();
}

// Draw stars
function drawStars() {
  stars.forEach(star => {
    if (star.collected) return;

    ctx.beginPath();

    ctx.arc(
      star.x,
      star.y,
      star.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = "#facc15";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#facc15";
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.closePath();
  });
}

// Draw obstacles
function drawObstacles() {
  obstacles.forEach(obstacle => {
    ctx.fillStyle = "#ef4444";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#ef4444";

    ctx.fillRect(
      obstacle.x,
      obstacle.y,
      obstacle.width,
      obstacle.height
    );

    ctx.shadowBlur = 0;
  });
}

// Background grid
function drawGrid() {
  ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
  ctx.lineWidth = 1;

  for (let x = 0; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  for (let y = 0; y < height; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

// Main game loop
function gameLoop() {
  ctx.clearRect(0, 0, width, height);

  drawGrid();

  if (gameRunning) {
    moveBall();
    moveObstacles();
    collectStars();
  }

  drawStars();
  drawObstacles();
  drawBall();

  requestAnimationFrame(gameLoop);
}

// Initial screen
ball.x = width / 2;
ball.y = height / 2;

createStars();
createObstacles();

updateUI();

gameLoop();
