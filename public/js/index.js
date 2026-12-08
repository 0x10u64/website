document.addEventListener("DOMContentLoaded", () => {
  /**
   * @template {Element} T
   * @param {string} id
   * @param {new (...args: any[]) => T} type
   */
  const queryElement = (id, type) => {
    const el = document.getElementById(id);
    if (!(el instanceof type)) {
      throw new Error(`Expected ${type} for #${id}`);
    }
    return el;
  };

  const els = {
    messageForm: queryElement("messageForm", HTMLFormElement),
    messageFormStatus: queryElement("messageFormStatus", HTMLParagraphElement),
    messageFileSpan: queryElement("messageFileSpan", HTMLSpanElement),
    messageSubmit: queryElement("messageFormSubmit", HTMLInputElement),
    meows: queryElement("meows", HTMLParagraphElement),
    meowButton: queryElement("meowButton", HTMLButtonElement),
    meowMessage: queryElement("meowMessage", HTMLSpanElement),
    localTime: queryElement("localTime", HTMLSpanElement),
  };

  queryElement("messageFileCheck", HTMLInputElement).addEventListener(
    "change",
    function () {
      els.messageFileSpan.classList.toggle("hidden");
    },
  );

  els.messageForm.reset();
  els.messageForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.target;
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const formData = new FormData(form);
    els.messageFormStatus.textContent = "Sending...";

    try {
      els.messageSubmit.disabled = true;

      const response = await fetch("/api/messages", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          data?.error || `Request failed with status ${response.status}`,
        );
      }

      form.reset();
      els.messageFileSpan.classList.add("hidden");

      els.messageFormStatus.textContent = "Message sent!";
    } catch (err) {
      els.messageFormStatus.textContent = `Error: ${err instanceof Error ? err.message : "Unknown error"}`;
    } finally {
      els.messageSubmit.disabled = false;
    }
  });

  els.meowButton.addEventListener("click", async () => {
    els.meowMessage.textContent = "Sending meow...";

    try {
      const response = await fetch("/api/meow", {
        method: "POST",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          data?.error || `Request failed with status ${response.status}`,
        );
      }

      const data = await response.json();
      els.meows.textContent = `Meows: ${data.meows}`;

      els.meowMessage.textContent = "";
    } catch (err) {
      els.meowMessage.textContent = `Error: ${err instanceof Error ? err.message : "Unknown error"}`;
    }
  });

  const localTimeTimer = () => {
    const localTime = new Intl.DateTimeFormat("en-US", {
      timeZone: "+05:00",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });

    const localTimeString = localTime.format(new Date());

    if (els.localTime.textContent != localTimeString) {
      els.localTime.textContent = localTimeString;
    }

    setTimeout(localTimeTimer, 100);
  };

  localTimeTimer();
});
