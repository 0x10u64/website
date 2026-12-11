document.addEventListener("DOMContentLoaded", () => {
  const localTimeSpan = document.getElementById("localTime");
  if (!(localTimeSpan instanceof HTMLSpanElement)) {
    return;
  }

  const localTimeTimer = () => {
    const localTime = new Intl.DateTimeFormat("en-US", {
      timeZone: "+05:00",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    });

    const localTimeString = localTime.format(new Date());
    if (localTimeSpan.textContent != localTimeString) {
      localTimeSpan.textContent = localTimeString;
    }

    setTimeout(localTimeTimer, 100);
  };

  localTimeTimer();
});
