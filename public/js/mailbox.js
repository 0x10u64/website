document.addEventListener("DOMContentLoaded", async () => {
  const password = new URLSearchParams(window.location.search).get("password");

  try {
    const response = await fetch(`/api/messages?password=${password ?? ""}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || `Request failed with status ${response.status}`,
      );
    }

    data.messages.forEach(
      /**
       * @param {any} message
       */
      (message) => {
        const section = document.createElement("section");
        section.classList.add("in-mailbox");

        const timestamp = new Date(message.created_at).toUTCString();

        const titleP = document.createElement("p");
        titleP.classList.add("title");
        titleP.style.whiteSpace = "pre-wrap";
        titleP.textContent = `From ${message.author || "Anonymous"}\nat ${timestamp}:`;
        section.append(titleP);

        const content = document.createElement("p");
        content.classList.add("content");
        content.style.whiteSpace = "pre-wrap";

        content.append(document.createTextNode(message.content));

        if (message.file_url) {
          content.append(document.createElement("br"));

          const img = document.createElement("img");
          img.src = message.file_url;
          img.style.width = "100%";
          img.style.maxWidth = "16rem";
          content.append(img);
        }

        content.append(document.createElement("br"));

        const a = document.createElement("a");
        a.href = "/";
        a.textContent = "0x10u64.pages.dev";
        a.style.fontFamily = "monospace";
        a.style.textDecorationColor = "#fff";
        content.append(a);

        section.append(content);

        document.body.append(section);
      },
    );
  } catch (err) {
    const message = document.createElement("code");
    if (err instanceof Error) {
      message.textContent = err.message;
    }
  }
});
