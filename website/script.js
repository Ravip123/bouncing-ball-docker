const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const resetBtn = document.getElementById("reset-btn");

// Resize canvas to always fill window
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Ball properties
let ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  vx: 5,
  vy: 4,
  radius: 25,
  color: "#f97316"
};

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.vx = (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 3);
  ball.vy = (Math.random() > 0.5 ? 1 : -1) * (3 + Math.random() * 3);
}
resetBtn.addEventListener("click", resetBall);

// Click anywhere to give ball a random new direction
canvas.addEventListener("click", () => {
  resetBall();
});

// Main loop
function draw() {
  // Clear
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Move ball
  ball.x += ball.vx;
  ball.y += ball.vy;

  // Collision with walls (bounce)
  if (ball.x + ball.radius > canvas.width) {
    ball.x = canvas.width - ball.radius;
    ball.vx *= -1;
  } else if (ball.x - ball.radius < 0) {
    ball.x = ball.radius;
    ball.vx *= -1;
  }

  if (ball.y + ball.radius > canvas.height) {
    ball.y = canvas.height - ball.radius;
    ball.vy *= -1;
  } else if (ball.y - ball.radius < 0) {
    ball.y = ball.radius;
    ball.vy *= -1;
  }

  // Draw ball
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = ball.color;
  ctx.fill();
  ctx.closePath();

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);

