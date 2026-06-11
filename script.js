const button = document.querySelector("#confirmButton");
const statusText = document.querySelector("#confirmStatus");
const buttonText = button.querySelector(".confirm-text");
const confettiLayer = document.querySelector(".confetti-layer");
const videoButton = document.querySelector("#videoButton");
const videoPlayer = document.querySelector("#videoPlayer");
const localVideo = document.querySelector("#localVideo");

const STORAGE_KEY = "kumed-confirmation-state";
const confettiColors = ["#007a73", "#356d32", "#7fa845", "#c7a14d", "#1f9d4d"];

function setConfirmed() {
  button.classList.remove("is-loading", "is-pressing");
  button.classList.add("is-confirmed");
  buttonText.textContent = "ยืนยันสิทธิ์แล้ว";
  statusText.textContent = "สถานะล่าสุด: ยืนยันสิทธิ์แล้ว";
  button.setAttribute("aria-label", "ยืนยันสิทธิ์แล้ว");
}

function setUnconfirmed() {
  button.classList.remove("is-loading", "is-pressing", "is-confirmed");
  buttonText.textContent = "ยืนยันสิทธิ์";
  statusText.textContent = "พร้อมสำหรับการยืนยันสิทธิ์";
  button.setAttribute("aria-label", "ยืนยันสิทธิ์");
}

function launchConfetti() {
  const total = 34;

  for (let index = 0; index < total; index += 1) {
    const piece = document.createElement("span");
    const direction = index % 2 === 0 ? 1 : -1;
    const x = direction * (70 + Math.random() * 260);
    const y = -160 - Math.random() * 260;
    const rotation = `${direction * (180 + Math.random() * 420)}deg`;

    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${x}px`);
    piece.style.setProperty("--y", `${y}px`);
    piece.style.setProperty("--rotation", rotation);
    piece.style.setProperty(
      "--piece-color",
      confettiColors[index % confettiColors.length],
    );
    piece.style.animationDelay = `${Math.random() * 110}ms`;

    confettiLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 1500);
  }
}

if (window.localStorage.getItem(STORAGE_KEY) === "confirmed") {
  setConfirmed();
}

button.addEventListener("click", () => {
  if (button.classList.contains("is-loading")) {
    return;
  }

  if (button.classList.contains("is-confirmed")) {
    window.localStorage.removeItem(STORAGE_KEY);
    setUnconfirmed();
    return;
  }

  button.classList.add("is-pressing");

  window.setTimeout(() => {
    button.classList.remove("is-pressing");
    button.classList.add("is-loading");
    buttonText.textContent = "กำลังยืนยัน...";
    statusText.textContent = "กำลังบันทึกสถานะ";
  }, 140);

  window.setTimeout(() => {
    window.localStorage.setItem(STORAGE_KEY, "confirmed");
    setConfirmed();
    launchConfetti();
  }, 1150);
});

videoButton.addEventListener("click", () => {
  videoPlayer.classList.add("is-playing");
  localVideo.muted = true;
  const playAttempt = localVideo.play();

  if (playAttempt) {
    playAttempt.catch(() => {
      localVideo.setAttribute("controls", "");
    });
  }
});
