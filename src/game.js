const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const COLS = 16;
const ROWS = 12;
const CELL_W = canvas.width / COLS;
const CELL_H = canvas.height / ROWS;

// 0 = wall, 1 = path, 2 = player start, 3 = exit
const MAP = [
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,1,1,1,0,1,1,1,1,1,0,1,1,1,1,0],
  [0,1,0,1,0,1,0,0,0,1,0,1,0,0,1,0],
  [0,1,0,1,1,1,0,1,1,1,0,1,0,2,1,0],
  [0,1,0,0,0,1,0,1,0,0,0,1,0,0,1,0],
  [0,1,1,1,0,1,1,1,0,1,1,1,1,1,1,0],
  [0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0],
  [0,1,1,1,1,1,0,1,1,1,0,1,1,1,1,0],
  [0,1,0,0,0,1,0,0,0,1,0,1,0,0,0,0],
  [0,1,1,1,0,1,1,1,0,1,1,1,0,1,3,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

let px = 13, py = 3;
let gameWon = false;
const keys = {};

document.addEventListener('keydown', e => { keys[e.key] = true; e.preventDefault(); });
document.addEventListener('keyup', e => { keys[e.key] = false; });

function draw() {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const c = MAP[y][x];
      if (c === 0) {
        ctx.fillStyle = '#3a7';
        ctx.fillRect(x * CELL_W, y * CELL_H, CELL_W, CELL_H);
      } else if (c === 1 || c === 3) {
        ctx.fillStyle = '#222';
        ctx.fillRect(x * CELL_W + 1, y * CELL_H + 1, CELL_W - 2, CELL_H - 2);
      }
    }
  }

  if (!gameWon) {
    ctx.fillStyle = '#5bf';
    ctx.fillRect(px * CELL_W + 4, py * CELL_H + 4, CELL_W - 8, CELL_H - 8);
  } else {
    ctx.fillStyle = '#0f0';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('YOU ESCAPED!', canvas.width/2, canvas.height/2);
  }
}

function update() {
  if (gameWon) return;
  let nx = px, ny = py;
  if (keys['ArrowUp'] || keys['w']) ny--;
  if (keys['ArrowDown'] || keys['s']) ny++;
  if (keys['ArrowLeft'] || keys['a']) nx--;
  if (keys['ArrowRight'] || keys['d']) nx++;

  if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
    if (MAP[ny][nx] !== 0) {
      px = nx; py = ny;
      if (MAP[ny][nx] === 3) gameWon = true;
    }
  }
}

function loop() { update(); draw(); requestAnimationFrame(loop); }
loop();
