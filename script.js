
/* =====================================
   AURIER STORE PAYMENT CENTER
   CONFIGURATION
===================================== */

// NOMOR WHATSAPP ADMIN
const WHATSAPP_ADMIN = "6289643889077";

// DATA PEMBAYARAN
const PAYMENT_ACCOUNTS = [
    {
        name: "DANA",
        type: "E-Wallet",
        number: "085293623460",
        logo: "assets/logos/dana.webp"
    },
    {
        name: "GoPay",
        type: "E-Wallet",
        number: "089643889077",
        logo: "assets/logos/gopay.webp"
    },
    {
        name: "ShopeePay",
        type: "E-Wallet",
        number: "089643889077",
        logo: "assets/logos/shopeepay.webp"
    },
    {
        name: "OVO",
        type: "E-Wallet",
        number: "089643889077",
        logo: "assets/logos/ovo.webp"
    },
    {
        name: "BCA",
        type: "Bank Transfer",
        number: "1490634483",
        logo: "assets/logos/bca.webp"
    },
    {
        name: "SeaBank",
        type: "Bank Transfer",
        number: "901593593466",
        logo: "assets/logos/seabank.webp"
    },
    {
        name: "Bank Jago",
        type: "Bank Transfer",
        number: "107266410763",
        logo: "assets/logos/jago.webp"
    },
    {
        name: "Line Bank",
        type: "Bank Transfer",
        number: "15729051430",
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

        const image = document.createElement("img");
        image.src = account.logo;
        image.alt = `Logo ${account.name}`;
        image.loading = "lazy";

        logo.appendChild(image);

        // INFORMASI AKUN
        const info = document.createElement("div");
        info.className = "account-info";

        const title = document.createElement("h3");
        title.textContent = account.name;

        const description = document.createElement("small");
        description.textContent = account.type;

        const number = document.createElement("div");
        number.className = "account-number";
        number.textContent = account.number || "Nomor belum diatur";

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

                    const temporaryInput = document.createElement("textarea");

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

    // TAMBAHKAN QRIS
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

    return `halo admin aurier store, aku sudah transfer yaa

nama pengirim: ${sender}
metode pembayaran: ${method}
nominal transfer: Rp${amount}
detail pesanan: ${order}

mohon dicek ya, terima kasih!

AURIERSTORE`;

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
   BACKGROUND MUSIC
   AUTO PLAY + AUTO PAUSE + LOOP
===================================== */

const musicToggle = document.getElementById("musicToggle");
const backgroundMusic = document.getElementById("backgroundMusic");

let musicPlaying = false;
let musicManuallyPaused = false;
let musicWasPlayingBeforeHidden = false;

if (backgroundMusic) {

    backgroundMusic.volume = 0.5;
    backgroundMusic.loop = true;

    // UPDATE TOMBOL MUSIK
    function updateMusicButton() {

        if (!musicToggle) return;

        musicToggle.textContent = musicPlaying ? "♪" : "♫";

        musicToggle.title = musicPlaying
            ? "Matikan musik"
            : "Putar musik";

        musicToggle.setAttribute(
            "aria-label",
            musicPlaying ? "Matikan musik" : "Putar musik"
        );

        musicToggle.classList.toggle("playing", musicPlaying);

    }


    // PUTAR MUSIK
    async function startBackgroundMusic() {

        if (!backgroundMusic.paused) return;

        try {

            await backgroundMusic.play();

        } catch (error) {

            console.log(
                "Autoplay diblokir browser:",
                error.name
            );

        }

    }


    // STATUS MUSIK DIPUTAR
    backgroundMusic.addEventListener("play", () => {

        musicPlaying = true;
        updateMusicButton();

    });


    // STATUS MUSIK DIJEDA
    backgroundMusic.addEventListener("pause", () => {

        musicPlaying = false;
        updateMusicButton();

    });


    // TOMBOL MUSIK ON / OFF
    if (musicToggle) {

        musicToggle.addEventListener("click", async () => {

            if (backgroundMusic.paused) {

                musicManuallyPaused = false;
                musicWasPlayingBeforeHidden = false;

                await startBackgroundMusic();

            } else {

                musicManuallyPaused = true;
                musicWasPlayingBeforeHidden = false;

                backgroundMusic.pause();

            }

        });

    }


    // AUTOPLAY SAAT WEBSITE DIBUKA
    updateMusicButton();
    startBackgroundMusic();


    // PAUSE KETIKA WEBSITE DITINGGALKAN
    function handlePageVisibility() {

        if (document.hidden) {

            musicWasPlayingBeforeHidden = !backgroundMusic.paused;

            if (musicWasPlayingBeforeHidden) {

                backgroundMusic.pause();

            }

        } else {

            if (
                musicWasPlayingBeforeHidden &&
                !musicManuallyPaused
            ) {

                musicWasPlayingBeforeHidden = false;
                startBackgroundMusic();

            }

        }

    }


    document.addEventListener(
        "visibilitychange",
        handlePageVisibility
    );


    // PAUSE KETIKA BROWSER KEHILANGAN FOKUS
    window.addEventListener("blur", () => {

        if (!document.hidden) {

            musicWasPlayingBeforeHidden = !backgroundMusic.paused;

            if (musicWasPlayingBeforeHidden) {

                backgroundMusic.pause();

            }

        }

    });


    // PUTAR KEMBALI KETIKA BROWSER AKTIF
    window.addEventListener("focus", () => {

        if (
            musicWasPlayingBeforeHidden &&
            !document.hidden &&
            !musicManuallyPaused
        ) {

            musicWasPlayingBeforeHidden = false;
            startBackgroundMusic();

        }

    });


    // COBA PUTAR SETELAH INTERAKSI PERTAMA
    document.addEventListener("pointerdown", () => {

        if (
            !musicManuallyPaused &&
            !document.hidden &&
            backgroundMusic.paused &&
            !musicWasPlayingBeforeHidden
        ) {

            startBackgroundMusic();

        }

    });


    // ERROR AUDIO
    backgroundMusic.addEventListener("error", () => {

        console.error(
            "Gagal memuat assets/exile.mp3. Periksa lokasi file."
        );

    });

}


/* =====================================
   DARK / LIGHT MODE
===================================== */

const themeToggle = document.getElementById("themeToggle");

// AMBIL TEMA YANG TERSIMPAN
const savedTheme = localStorage.getItem("aurierTheme");

// TERAPKAN TEMA SAAT HALAMAN DIBUKA
if (savedTheme === "light") {

    document.body.classList.add("light-mode");

} else {

    document.body.classList.remove("light-mode");

}


// UPDATE IKON TEMA
function updateThemeButton() {

    if (!themeToggle) return;

    const isLightMode =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLightMode ? "☀" : "☾";

    themeToggle.title = isLightMode
        ? "Aktifkan dark mode"
        : "Aktifkan light mode";

}


// EVENT TOMBOL TEMA
if (themeToggle) {

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLightMode =
            document.body.classList.contains("light-mode");

        localStorage.setItem(
            "aurierTheme",
            isLightMode ? "light" : "dark"
        );

        updateThemeButton();

    });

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


// JALANKAN ANIMASI
if (!prefersReducedMotion) {

    setInterval(createSparkle, 1100);

}


/* =====================================
   CURRENT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
