// Set this to false after the message is approved to restore the midnight lock.
const previewMode = false;

// Birthday unlock: midnight on December 9, 2026, in India Standard Time.
const unlockTime = new Date("2026-12-09T00:00:00+05:30").getTime();

const locked = document.getElementById("locked");
const message = document.getElementById("message");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function twoDigits(value) {
  return String(value).padStart(2, "0");
}

function updatePage() {
  if (previewMode) {
    locked.hidden = true;
    message.hidden = false;
    document.title = "Happiest birthday, Niraa! 💛";
    return;
  }

  const remaining = unlockTime - Date.now();

  if (remaining <= 0) {
    locked.hidden = true;
    message.hidden = false;
    document.title = "Happiest birthday, Niraa! 💛";
    return;
  }

  locked.hidden = false;
  message.hidden = true;

  const totalSeconds = Math.floor(remaining / 1000);
  hours.textContent = twoDigits(Math.floor(totalSeconds / 3600));
  minutes.textContent = twoDigits(Math.floor((totalSeconds % 3600) / 60));
  seconds.textContent = twoDigits(totalSeconds % 60);
}

updatePage();
setInterval(updatePage, 1000);
