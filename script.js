
/* =====================================
   AURIER STORE PAYMENT CENTER
   Configuration
===================================== */

// NOMOR WHATSAPP ADMIN
const WHATSAPP_ADMIN = "6289643889077";

// DATA PEMBAYARAN
// Silakan sesuaikan nomor rekening dan nama pemilik.
// Isi nomor Bank Jago dan Hana Bank sebelum digunakan.

const PAYMENT_ACCOUNTS = [
  {
    name: "DANA",
    type: "E-Wallet",
    number: "085293623460",
    owner: "AURIER STORE",
    logo: "assets/logos/dana.webp"
  },
  {
    name: "GoPay",
    type: "E-Wallet",
    number: "089643889077",
    owner: "AURIER STORE",
    logo: "assets/logos/gopay.webp"
  },
  {
    name: "ShopeePay",
    type: "E-Wallet",
    number: "089643889077",
    owner: "AURIER STORE",
    logo: "assets/logos/shopeepay.webp"
  },
  {
    name: "OVO",
    type: "E-Wallet",
    number: "089643889077",
    owner: "AURIER STORE",
    logo: "assets/logos/ovo.webp"
  },
  {
    name: "BCA",
    type: "Bank Transfer",
    number: "1490634483",
    owner: "AURIER STORE",
    logo: "assets/logos/bca.webp"
  },
  {
    name: "SeaBank",
    type: "Bank Transfer",
    number: "901593593466",
    owner: "AURIER STORE",
    logo: "assets/logos/seabank.webp"
  },
  {
    name: "Bank Jago",
    type: "Bank Transfer",
    number: "107266410763",
    owner: "AURIER STORE",
    logo: "assets/logos/jago.webp"
  },
  {
    name: "Line Bank",
    type: "Bank Transfer",
    number: "15729051430",
    owner: "AURIER STORE",
    logo: "assets/logos/hana.webp"
  }
];


/* =====================================
   RENDER PAYMENT ACCOUNTS
===================================== */

const accountList = document.getElementById("accountList");
const methodSelect = document.getElementById("method");

if (accountList && methodSelect) {

  PAYMENT_ACCOUNTS.forEach((account, index) => {

    const card = document.createElement("article");
    card.className = "account-card";
    card.style.animationDelay = `${index * 0.08}s`;

    // LOGO
    const logo = document.createElement("div");
    logo.className = "account-logo";

    const fallback = document.createElement("span");
    fallback.textContent = account.symbol;
    logo.appendChild(fallback);

    if (account.logo) {

      const image = document.createElement("img");
      image.src = account.logo;
      image.alt = `Logo ${account.name}`;
      image.loading = "lazy";

      image.onerror = () => {
        image.remove();
      };

      logo.appendChild(image);

    }

    // INFORMASI AKUN
    const info = document.createElement("div");
    info.className = "account-info";

    const title = document.createElement("h3");
    title.textContent = account.name;

    const description = document.createElement("small");
    description.textContent =
      `${account.type} · ${account.owner}`;

    const number = document.createElement("div");
    number.className = "account-number";
    number.textContent =
      account.number || "Nomor belum diatur";

    info.append(title, description, number);

    // TOMBOL SALIN
    const copyButton = document.createElement("button");
    copyButton.className = "copy-button";
    copyButton.type = "button";
    copyButton.textContent = "Salin";

    if (!account.number) {

      copyButton.disabled = true;
      copyButton.textContent = "Belum ada";

    } else {

      copyButton.addEventListener("click", async () => {

        try {

          await navigator.clipboard.writeText(account.number);
          showToast("Nomor berhasil disalin! ♡");

        } catch (error) {

          const temporaryInput =
            document.createElement("textarea");

          temporaryInput.value = account.number;
          temporaryInput.style.position = "fixed";
          temporaryInput.style.opacity = "0";

          document.body.appendChild(temporaryInput);
          temporaryInput.select();

          const copied = document.execCommand("copy");
          temporaryInput.remove();

          showToast(
            copied
              ? "Nomor berhasil disalin! ♡"
              : "Gagal menyalin nomor."
          );

        }

      });

    }

    card.append(logo, info, copyButton);
    accountList.appendChild(card);

    // PILIHAN METODE PEMBAYARAN
    const option = document.createElement("option");
    option.value = account.name;
    option.textContent = account.name;

    methodSelect.appendChild(option);

  });

  // TAMBAHKAN QRIS SEBAGAI PILIHAN
  const qrisOption = document.createElement("option");

  qrisOption.value = "QRIS";
  qrisOption.textContent = "QRIS";

  methodSelect.insertBefore(
    qrisOption,
    methodSelect.children[1] || null
  );

}


/* =====================================
   WHATSAPP PAYMENT CONFIRMATION
===================================== */

const confirmForm = document.getElementById("confirmForm");
const previewText = document.getElementById("previewText");

const senderInput = document.getElementById("sender");
const amountInput = document.getElementById("amount");
const orderInput = document.getElementById("order");


function getPaymentMessage() {

  const sender =
    senderInput?.value.trim() || "[Nama pengirim]";

  const method =
    methodSelect?.value || "[Metode pembayaran]";

  const amount =
    amountInput?.value
      ? Number(amountInput.value).toLocaleString("id-ID")
      : "[Nominal transfer]";

  const order =
    orderInput?.value.trim() || "-";

  return `halo admin aurier store, aku sudah transfer ya ♡

Nama pengirim: ${sender}
Metode pembayaran: ${method}
Nominal transfer: Rp${amount}
Detail pesanan: ${order}

Mohon dicek ya, terima kasih!

✦ AURIER STORE ✦`;

}


// PREVIEW PESAN OTOMATIS
if (confirmForm && previewText) {

  confirmForm.addEventListener("input", () => {
    previewText.textContent = getPaymentMessage();
  });

  if (methodSelect) {
    methodSelect.addEventListener("change", () => {
      previewText.textContent = getPaymentMessage();
    });
  }

  // KIRIM WHATSAPP
  confirmForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!/^62\d{8,13}$/.test(WHATSAPP_ADMIN)) {

      alert(
        "Nomor WhatsApp admin belum benar. Silakan edit WHATSAPP_ADMIN di script.js."
      );

      return;

    }

    const message = getPaymentMessage();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(message)}`;

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

  });

}


/* =====================================
   TOAST NOTIFICATION
===================================== */

let toastTimeout;

function showToast(message) {

  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);

}


/* =====================================
   ORIGINAL DREAMY BACKSOUND
   Web Audio API
===================================== */

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

let audioContext = null;
let masterGain = null;
let musicPlaying = false;
let musicTimer = null;
let noteIndex = 0;


// MELODI ORIGINAL DREAMY
const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.00, 698.46,
  523.25, 659.25, 783.99, 1046.50,
  880.00, 783.99, 659.25, 587.33
];


function initializeAudio() {

  const AudioEngine =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioEngine) {
    throw new Error("Audio tidak didukung browser.");
  }

  if (!audioContext) {

    audioContext = new AudioEngine();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.45;

    masterGain.connect(audioContext.destination);

  }

}


function playNote(frequency, duration = 0.7) {

  if (!audioContext || !musicPlaying) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  const now = audioContext.currentTime;

  gain.gain.setValueAtTime(0.0001, now);

  gain.gain.exponentialRampToValueAtTime(
    0.035,
    now + 0.08
  );

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    now + duration
  );

  oscillator.connect(gain);
  gain.connect(masterGain);

  oscillator.start(now);
  oscillator.stop(now + duration);

}


function playMelody() {

  if (!musicPlaying) return;

  playNote(melody[noteIndex], 0.7);

  noteIndex = (noteIndex + 1) % melody.length;

  musicTimer = setTimeout(playMelody, 450);

}


async function toggleMusic() {

  try {

    if (!audioContext) {
      initializeAudio();
    }

    if (musicPlaying) {

      musicPlaying = false;

      clearTimeout(musicTimer);

      musicIcon.textContent = "♫";
      musicLabel.textContent = "PLAY MUSIC";

      musicToggle.classList.remove("playing");

      return;

    }

    await audioContext.resume();

    musicPlaying = true;
    noteIndex = 0;

    musicIcon.textContent = "♪";
    musicLabel.textContent = "MUSIC ON";

    musicToggle.classList.add("playing");

    playMelody();

  } catch (error) {

    console.error(error);
    showToast("Audio tidak dapat diputar.");

  }

}


if (musicToggle) {
  musicToggle.addEventListener("click", toggleMusic);
}


/* =====================================
   FLOATING SPARKLE ANIMATION
===================================== */

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createSparkle() {

  if (prefersReducedMotion) return;

  const sparkle = document.createElement("span");

  const symbols = ["✦", "✧", "♡", "⋆", "✩"];

  sparkle.className = "sparkle";

  sparkle.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  sparkle.style.left =
    Math.random() * 100 + "vw";

  sparkle.style.bottom = "-20px";

  sparkle.style.fontSize =
    (Math.random() * 12 + 10) + "px";

  sparkle.style.animationDuration =
    (Math.random() * 3 + 4) + "s";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 8000);

}


if (!prefersReducedMotion) {
  setInterval(createSparkle, 1100);
}


/* =====================================
   VISIBILITY CONTROL
===================================== */

// MUSIK BERHENTI KETIKA PENGUNJUNG PINDAH TAB
document.addEventListener("visibilitychange", () => {

  if (document.hidden && musicPlaying) {

    musicPlaying = false;

    clearTimeout(musicTimer);

    if (musicIcon) musicIcon.textContent = "♫";
    if (musicLabel) musicLabel.textContent = "PLAY MUSIC";

    musicToggle?.classList.remove("playing");

  }

});


/* =====================================
   CURRENT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
