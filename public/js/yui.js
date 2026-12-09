document.addEventListener("DOMContentLoaded", () => {
  const yuiContainer = document.getElementById("yuiContainer");
  const yuiButton = document.getElementById("yuiButton");
  const yuiFriends = document.getElementById("yuiFriends");

  let total = 0;
  let amount = 1;

  if (yuiButton) {
    yuiButton.addEventListener("click", () => {
      if (yuiContainer) {
        const audio = new Audio("/audio/yahoo.mp3");
        audio.play();

        for (let i = 0; i < amount; i++) {
          setTimeout(() => {
            const yui = document.createElement("img");
            yui.src = "/img/yui.png";
            yui.alt = "yui";
            yui.classList.add("yui", "clone");

            if (Math.random() < 1 / 1024) {
              yui.classList.add("golden");
            } else if (Math.random() < 1 / 512) {
              yui.classList.add("green");
            }

            yuiContainer.appendChild(yui);
            total++;

            if (yuiFriends) {
              yuiFriends.textContent =
                total == 1
                  ? "When you have a friend"
                  : `When you have ${total} friends`;
            }
          }, i * 50);
        }

        amount++;
      }
    });
  }
});
