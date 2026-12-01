document.addEventListener("DOMContentLoaded", async () => {
  let el = document.getElementById("messages");
  if (!(el instanceof HTMLElement)) {
    throw new Error("#messages must be an HTML element");
  }

  const container = el;

  const password = new URLSearchParams(window.location.search).get("password");

  try {
    const response = await fetch(
      `/functions/messages?password=${password ?? ""}`,
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || `Request failed with status ${response.status}`,
      );
    }

    container.replaceChildren();
    data.messages.forEach(
      /**
       * @param {any} message
       */
      (message) => {
        const section = document.createElement("section");

        const text = document.createElement("p");
        text.style.whiteSpace = "pre-wrap";

        const timestamp = new Date(message.created_at).toUTCString();

        text.textContent = `From ${message.author || "Anonymous"}\nat ${timestamp}:\n\n${message.content}`;
        section.append(text);

        if (message.file_url) {
          section.append(document.createElement("br"));

          const img = document.createElement("img");
          img.src = message.file_url;
          img.style.width = "100%";
          img.style.maxWidth = "16rem";
          section.append(img);

          section.append(document.createElement("br"));
        }

        section.append(document.createElement("br"));

        const a = document.createElement("a");
        a.href = "/";
        a.textContent = "0x10u64.pages.dev";
        a.style.fontFamily = "monospace";
        a.style.color = "#057";
        a.style.textDecorationColor = "#057";
        section.append(a);

        container.append(section);
      },
    );
  } catch (err) {
    const message = document.createElement("code");
    if (err instanceof Error) {
      message.textContent = err.message;
    }
    container.replaceChildren(message);
  }
});
