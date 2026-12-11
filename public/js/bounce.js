document.addEventListener("DOMContentLoaded", () => {
  /**
   * @template {Element} T
   * @param {string} query
   * @param {new () => T} type
   * @returns {T}
   */
  const queryElement = (query, type) => {
    const el = document.querySelector(query);
    if (!(el instanceof type)) {
      throw new TypeError(
        `Element of query "${query}" is not of type "${type}"`,
      );
    }
    return el;
  };

  const els = {
    startNotice: queryElement("#start-notice", HTMLParagraphElement),
    inputContainer: queryElement("#input-container", HTMLParagraphElement),
    imageInput: queryElement("#image-input", HTMLInputElement),
    canvas: queryElement("#canvas", HTMLCanvasElement),
    controls: queryElement("#controls", HTMLParagraphElement),
    left: queryElement("#left", HTMLButtonElement),
    right: queryElement("#right", HTMLButtonElement),
  };

  /** @type {ImageBitmap | null} */
  let playerBitmap = null;

  els.imageInput.value = "";
  els.imageInput.addEventListener("change", async () => {
    const file = els.imageInput.files?.[0];
    if (!file?.type.startsWith("image/")) return;

    playerBitmap = await createImageBitmap(file);

    els.startNotice.hidden = true;
    els.inputContainer.hidden = true;
    els.canvas.hidden = false;
    els.controls.hidden = false;
  });

  const ctx = els.canvas.getContext("2d");
  if (!ctx) return;

  let playerX = 400 - 64;
  let playerY = 64;
  let playerDirectionX = 0;
  let playerDirectionY = 1;

  let platformX = 0;
  let platformTargetX = 0;

  els.left.addEventListener("pointerdown", () => {
    platformTargetX -= 100;
  });

  els.right.addEventListener("pointerdown", () => {
    platformTargetX += 100;
  });

  setInterval(() => {
    if (!playerBitmap) {
      return;
    }

    playerX += playerDirectionX * 8;
    playerY += playerDirectionY * 8;

    if (platformTargetX < 50) {
      platformTargetX = 50;
    } else if (platformTargetX > 800 - 50) {
      platformTargetX = 800 - 50;
    }

    if (platformX < platformTargetX) {
      platformX += 25;
    } else if (platformX > platformTargetX) {
      platformX -= 25;
    }

    if (playerX - 32 < 0) {
      playerDirectionX = 1;
    } else if (playerX + 32 > 800) {
      playerDirectionX = -1;
    }

    if (playerY - 32 < 0) {
      playerDirectionY = 1;
    } else if (
      playerY + 32 >= 600 - 32 &&
      playerX - 32 <= platformX + 50 &&
      playerX + 32 >= platformX - 50
    ) {
      playerDirectionY = -1;

      if (playerDirectionX == 0) {
        playerDirectionX = 1;
      }
    }

    if (playerY - 32 >= 600) {
      playerY = -32;
    }

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 800, 600);

    ctx.drawImage(playerBitmap, playerX - 32, playerY - 32, 64, 64);

    ctx.fillStyle = "#285577";
    ctx.fillRect(platformX - 50, 600 - 32, 100, 16);
    ctx.strokeStyle = "#4c7899";
    ctx.strokeRect(platformX - 50, 600 - 32, 100, 16);
  }, 32);
});
