document.addEventListener("DOMContentLoaded", async () => {
  const canvas = document.getElementById("canvas");
  if (!(canvas instanceof HTMLCanvasElement)) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 800, 600);

  ctx.strokeStyle = "#fff";

  /** @type {{x: number, y: number}} */
  let nextPoint = { x: 400, y: 300 };

  /**
   * @param {number} x
   * @param {number} y
   */
  const planet = async (x, y) => {
    /**
     * @param {number} t
     */
    const animate = async (t = 20) => {
      await new Promise((resolve) => setTimeout(resolve, t));
    };

    for (let i = 0; i < 2; i++) {
      const r = 32 + Math.random() * 32;

      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;

        if (i == 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
      ctx.stroke();

      await animate();
    }

    for (let i = 0; i < 4; i++) {
      const r = 64 + Math.random() * 64;
      const a = Math.random() * Math.PI * 2;

      ctx.beginPath();
      for (let j = 0; j < 4; j++) {
        const a0 = a + ((j / 4) * Math.PI) / 2;
        const px = x + Math.cos(a0) * r;
        const py = y + Math.sin(a0) * r;

        if (i == 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      await animate();
    }

    nextPoint = {
      x: 64 + Math.random() * (800 - 128),
      y: 64 + Math.random() * (600 - 128),
    };

    ctx.moveTo(x, y);
    ctx.lineTo(nextPoint.x, nextPoint.y);
    ctx.stroke();

    await animate(200);
  };

  let step = 0;
  let points = [];

  while (true) {
    if (step % 4 == 3) {
      points = [];
      ctx.fillRect(0, 0, 800, 600);
    }

    const point = nextPoint;
    points.push(point);

    await planet(point.x, point.y);
    step += 1;
  }
});
