const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");
const spinner = document.getElementById("spinner");
const downloadFill = document.getElementById("downloadFill");
const progressText = document.getElementById("progressText");
const satisfiedCount = document.getElementById("satisfiedCount");
const uploadedCount = document.getElementById("uploadedCount");
const scanText = document.getElementById("scanText");
const toast = document.getElementById("toast");
const cookieBanner = document.getElementById("cookieBanner");
const cookieBtn = document.getElementById("cookieBtn");
const konamiBanner = document.getElementById("konamiBanner");
const certCard = document.getElementById("certCard");
const certModal = document.getElementById("certModal");
const closeModal = document.getElementById("closeModal");
const registryFlag = document.getElementById("registryFlag");
const registryCountry = document.getElementById("registryCountry");

let clickCount = 0;
let progressStarted = false;
let hoverEvadeCount = 0;
let uploaded = 2913;

console.log("Hey, you're pretty smart. We still got your passwords though.");

function showToast(message, duration = 2200) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  window.clearTimeout(showToast.hideTimer);
  showToast.hideTimer = window.setTimeout(() => {
    toast.classList.add("hidden");
  }, duration);
}

function formatNum(number) {
  return Number(number).toLocaleString("en-US");
}

function runFakeProgress() {
  if (progressStarted) {
    return;
  }
  progressStarted = true;

  let progress = 0;
  const interval = window.setInterval(() => {
    progress += progress < 92 ? 2 : 1;
    if (progress >= 99) {
      progress = 99;
      window.clearInterval(interval);
    }
    downloadFill.style.width = `${progress}%`;
    progressText.textContent = `Download progress: ${progress}%`;
  }, 150);
}

function runThreeSecondScan() {
  scanText.classList.add("active");
  scanText.textContent = "Virus scan in progress...";
  window.setTimeout(() => {
    scanText.textContent = "Virus scan complete in exactly 3.0s: 0 threats acknowledged.";
    window.setTimeout(() => {
      scanText.classList.remove("active");
    }, 1400);
  }, 3000);
}

function animateSatisfiedUsers(target) {
  const start = Number(satisfiedCount.textContent.replace(/,/g, ""));
  const duration = 1300;
  const startedAt = performance.now();

  function tick(now) {
    const elapsed = now - startedAt;
    const ratio = Math.min(elapsed / duration, 1);
    const eased = 1 - (1 - ratio) ** 3;
    const value = Math.floor(start + (target - start) * eased);
    satisfiedCount.textContent = formatNum(value);
    if (ratio < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function blastConfetti() {
  const colors = ["#00b08f", "#ffcc48", "#5fb5ff", "#7ed957", "#ff6a6a"];
  for (let i = 0; i < 120; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = `${-10 - Math.random() * 20}px`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.animationDelay = `${Math.random() * 250}ms`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 1500);
  }
}

function handleDownloadClick() {
  clickCount += 1;

  if (clickCount === 1) {
    downloadStatus.textContent = "Status: Preparing your download...";
    spinner.classList.remove("hidden");
    runFakeProgress();
    runThreeSecondScan();
    return;
  }

  if (clickCount === 2) {
    animateSatisfiedUsers(47832491);
    downloadStatus.textContent = "Status: Demand surge detected. Users are extremely satisfied.";
    return;
  }

  if (clickCount === 3) {
    const wantsCancel = window.confirm("Are you SURE you want to cancel your download?");
    downloadStatus.textContent = wantsCancel
      ? "Status: Cancellation request rejected for your protection."
      : "Status: Great decision. The process was never cancelable.";
    return;
  }

  if (clickCount === 4) {
    downloadStatus.textContent = "Status: Download complete!";
    showToast("Download completed successfully. File intentionally omitted.");
    return;
  }

  if (clickCount === 5) {
    downloadStatus.textContent = "Status: Thank you for trusting us with everything.";
    blastConfetti();
    return;
  }

  const fallback = [
    "Status: Reticulating legal disclaimers...",
    "Status: Encrypting your confidence...",
    "Status: Backing up your files to places...",
  ];
  downloadStatus.textContent = fallback[clickCount % fallback.length];
}

function setupPlatforms() {
  const buttons = document.querySelectorAll(".platform");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      downloadStatus.textContent = `Status: ${button.dataset.platform} package selected. Same installer, different vibes.`;
    });
  });
}

function setupEvadingButton() {
  downloadBtn.addEventListener("mouseenter", () => {
    hoverEvadeCount += 1;
    const drift = Math.min(hoverEvadeCount * 3, 22);
    const x = (Math.random() > 0.5 ? 1 : -1) * drift;
    const y = (Math.random() > 0.5 ? 1 : -1) * Math.floor(drift * 0.6);
    downloadBtn.style.transform = `translate(${x}px, ${y}px)`;
  });

  downloadBtn.addEventListener("mouseleave", () => {
    window.setTimeout(() => {
      downloadBtn.style.transform = "translate(0, 0)";
    }, 260);
  });
}

function setupRightClickTrap() {
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    showToast("Nice try.");
  });
}

function setupKonami() {
  const sequence = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let index = 0;

  document.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === sequence[index]) {
      index += 1;
      if (index === sequence.length) {
        konamiBanner.classList.remove("hidden");
        showToast("Cheat mode enabled.");
        window.setTimeout(() => konamiBanner.classList.add("hidden"), 5200);
        index = 0;
      }
      return;
    }

    index = key === sequence[0] ? 1 : 0;
  });
}

function setupCookieBanner() {
  window.setTimeout(() => {
    cookieBanner.classList.remove("hidden");
  }, 30000);

  cookieBtn.addEventListener("click", () => {
    cookieBanner.classList.add("hidden");
    showToast("Consent accepted retroactively.");
  });
}

function rotateRegistryCountry() {
  const jurisdictions = [
    { flag: "🇰🇳", country: "St. Kitts and Nevis" },
    { flag: "🇻🇺", country: "Vanuatu" },
    { flag: "🇵🇦", country: "Panama" },
    { flag: "🇨🇾", country: "Cyprus" },
    { flag: "🇲🇹", country: "Malta" },
    { flag: "🇧🇿", country: "Belize" },
    { flag: "🇱🇷", country: "Liberia" },
  ];

  const pick = jurisdictions[Math.floor(Math.random() * jurisdictions.length)];
  registryFlag.textContent = pick.flag;
  registryCountry.textContent = pick.country;
}

function setupCertificateModal() {
  function open() {
    certModal.classList.remove("hidden");
    certModal.setAttribute("aria-hidden", "false");
  }

  function close() {
    certModal.classList.add("hidden");
    certModal.setAttribute("aria-hidden", "true");
  }

  certCard.addEventListener("click", open);
  certCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });

  closeModal.addEventListener("click", close);
  certModal.addEventListener("click", (event) => {
    if (event.target === certModal) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !certModal.classList.contains("hidden")) {
      close();
    }
  });
}

function startUploadCounter() {
  window.setInterval(() => {
    uploaded += Math.floor(Math.random() * 15) + 1;
    uploadedCount.textContent = formatNum(uploaded);
  }, 2000);
}

downloadBtn.addEventListener("click", handleDownloadClick);
setupPlatforms();
setupEvadingButton();
setupRightClickTrap();
setupKonami();
setupCookieBanner();
rotateRegistryCountry();
setupCertificateModal();
startUploadCounter();
