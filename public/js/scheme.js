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

  /**
   * @param {number} x
   * @param {number} y
   * @param {{x: number, y: number}} next
   */
  const planet = async (x, y, next) => {
    /**
     * @param {number} x0
     * @param {number} y0
     * @param {number} x1
     * @param {number} y1
     */
    const line = async (x0, y0, x1, y1) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      await new Promise((resolve) => setTimeout(resolve, 15));
    };

    for (let i = 0; i < 2; i++) {
      const r = 32 + Math.random() * 32;

      let prev = null;
      let first = null;

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const p = { x: x + Math.cos(a) * r, y: y + Math.sin(a) * r };

        if (prev) {
          await line(prev.x, prev.y, p.x, p.y);
        } else {
          first = p;
        }

        prev = p;
      }

      if (prev && first) {
        await line(prev.x, prev.y, first.x, first.y);
      }
    }

    for (let i = 0; i < 4; i++) {
      const r = 64 + Math.random() * 64;
      const a = Math.random() * Math.PI * 2;

      let prev = null;

      for (let j = 0; j < 4; j++) {
        const a0 = a + ((j / 4) * Math.PI) / 2;
        const p = { x: x + Math.cos(a0) * r, y: y + Math.sin(a0) * r };

        if (prev) {
          await line(prev.x, prev.y, p.x, p.y);
        }

        prev = p;
      }
    }

    if (next) {
      await line(x, y, next.x, next.y);
    }
  };

  const statusEl = document.getElementById("status");
  if (!statusEl) {
    return;
  }

  let step = 0;

  /** @type {Array<{x: number, y: number}>} */
  let points = [];

  while (true) {
    if (step % 4 == 0) {
      ctx.fillRect(0, 0, 800, 600);
      points = [];

      for (let i = 0; i < 4; i++) {
        let best = null;
        let bestDist = -1;

        for (let j = 0; j < 8; j++) {
          const c = {
            x: 64 + Math.random() * (800 - 128),
            y: 64 + Math.random() * (600 - 128),
          };

          const d = Math.min(
            ...points.map((p) => Math.hypot(p.x - c.x, p.y - c.y)),
          );

          if (d > bestDist) {
            best = c;
            bestDist = d;
          }
        }

        if (best) {
          points.push(best);
        }
      }
    }

    const point = points[step % 4];
    const next = points[(step % 4) + 1];

    const pointString = `{${Math.floor(point.x)}, ${Math.floor(point.y)}}`;
    const nextString = next
      ? `{${Math.floor(next.x)}, ${Math.floor(next.y)}}`
      : "!";
    statusEl.textContent = `${pointString} -> ${nextString}`;

    await planet(point.x, point.y, next);

    step += 1;
  }
});
