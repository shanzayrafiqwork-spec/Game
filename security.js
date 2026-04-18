const lasers = [
  { x: 200, y: 300, width: 200, active: true }
];

function updateLasers() {
  lasers.forEach(l => {
    if (Math.random() < 0.01) l.active = !l.active;
  });
}

function drawLasers(ctx) {
  lasers.forEach(l => {
    if (l.active) {
      ctx.fillStyle = "red";
      ctx.fillRect(l.x, l.y, l.width, 4);
    }
  });
}

function laserHit(player) {
  return lasers.some(l =>
    l.active &&
    player.x < l.x + l.width &&
    player.x + player.size > l.x &&
    player.y < l.y + 4 &&
    player.y + player.size > l.y
  );
}
