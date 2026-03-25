const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const W = canvas.width;
const H = canvas.height;

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const keys = {};
window.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
window.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

const player = {
  x: W / 2,
  y: H / 2,
  r: 16,
  speed: 3,
  hp: 100,
  maxHp: 100
};

let lastTime = performance.now();

function update(dt) {
  let vx = 0, vy = 0;
  if (keys["w"] || keys["arrowup"]) vy -= 1;
  if (keys["s"] || keys["arrowdown"]) vy += 1;
  if (keys["a"] || keys["arrowleft"]) vx -= 1;
  if (keys["d"] || keys["arrowright"]) vx += 1;

  const len = Math.hypot(vx, vy);
  if (len > 0) {
    vx /= len;
    vy /= len;
    player.x += vx * player.speed;
    player.y += vy * player.speed;
  }

  player.x = Math.max(0, Math.min(W, player.x));
  player.y = Math.max(0, Math.min(H, player.y));
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, W, H);

  ctx.beginPath();
  ctx.fillStyle = "#0f0";
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();
}

function loop(now) {
  const dt = now - lastTime;
  lastTime = now;

  update(dt);
  draw();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);