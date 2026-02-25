const openInviteButton = document.getElementById("openInvite");
const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");

openInviteButton.addEventListener("click", () => {
  envelopeScreen.classList.add("opened");
  invitation.classList.add("visible");
});

const targetDate = new Date("2026-05-09T17:30:00");
const dayEl = document.getElementById("days");
const hourEl = document.getElementById("hours");
const minEl = document.getElementById("minutes");
const secEl = document.getElementById("seconds");

function updateCountdown() {
  const now = new Date();
  const remaining = targetDate - now;

  if (remaining <= 0) {
    dayEl.textContent = "000";
    hourEl.textContent = "00";
    minEl.textContent = "00";
    secEl.textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  dayEl.textContent = String(days).padStart(3, "0");
  hourEl.textContent = String(hours).padStart(2, "0");
  minEl.textContent = String(minutes).padStart(2, "0");
  secEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
