const enemies = [
  {
    x: 350,
    y: 200,
    angle: 0,
    fov: Math.PI / 3,
    range: 120,
    dir: 1,

    update() {
      this.x += this.dir * 1.5;
      if (this.x > 550 || this.x < 200) this.dir *= -1;
      this.angle = this.dir > 0 ? 0 : Math.PI;
    },

    draw(ctx) {
      ctx.fillStyle = "red";
      ctx.fillRect(this.x, this.y, 20, 20);

      // vision cone
      ctx.beginPath();
      ctx.moveTo(this.x + 10, this.y + 10);
      ctx.arc(this.x + 10, this.y + 10, this.range,
        this.angle - this.fov / 2,
        this.angle + this.fov / 2);
      ctx.fillStyle = "rgba(255,255,0,0.2)";
      ctx.fill();
    },

    detect(player) {
      let dx = player.x - this.x;
      let dy = player.y - this.y;
      let dist = Math.sqrt(dx*dx + dy*dy);

      if (dist > this.range) return false;

      let angleToPlayer = Math.atan2(dy, dx);
      let diff = Math.abs(angleToPlayer - this.angle);

      return diff < this.fov / 2;
    }
  }
];

