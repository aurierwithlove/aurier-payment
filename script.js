// EDIT DATA PEMBAYARAN DI BAGIAN INI
const WHATSAPP_ADMIN = "628xxxxxxxxxx"; // Ganti dengan nomor WhatsApp admin, format 62 tanpa tanda +
const PAYMENT_ACCOUNTS = [
  { name: "DANA", type: "E-wallet", number: "Isi nomor DANA", owner: "AURIER STORE", symbol: "D" },
  { name: "GoPay", type: "E-wallet", number: "Isi nomor GoPay", owner: "AURIER STORE", symbol: "G" },
  { name: "ShopeePay", type: "E-wallet", number: "Isi nomor ShopeePay", owner: "AURIER STORE", symbol: "S" },
  { name: "SeaBank", type: "Bank", number: "Isi nomor rekening", owner: "AURIER STORE", symbol: "S" },
  { name: "BCA", type: "Bank", number: "Isi nomor rekening", owner: "AURIER STORE", symbol: "B" }
];

const accountList = document.querySelector("#accountList");
const methodSelect = document.querySelector("#method");
PAYMENT_ACCOUNTS.forEach((account) => {
  const card = document.createElement("article");
  card.className = "account-card";
  card.innerHTML = `<div class="account-logo">${account.symbol}</div>
    <div class="account-info"><h3>${account.name}</h3><small>${account.type} · ${account.owner}</small>
    <div class="account-number">${account.number}</div></div>
    <button class="copy-button" type="button">Salin</button>`;
  card.querySelector("button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(account.number);
      showToast("Nomor berhasil disalin");
    } catch {
      showToast("Tidak bisa menyalin otomatis");
    }
  });
  accountList.appendChild(card);
  const option = document.createElement("option");
  option.value = account.name;
  option.textContent = account.name;
  methodSelect.appendChild(option);
});
["QRIS"].forEach((name) => {
  const option = document.createElement("option");
  option.value = name; option.textContent = name; methodSelect.insertBefore(option, methodSelect.children[1] || null);
});

const form = document.querySelector("#confirmForm");
const preview = document.querySelector("#previewText");
function makeMessage() {
  const sender = document.querySelector("#sender").value.trim() || "[nama pengirim]";
  const method = methodSelect.value || "[metode pembayaran]";
  const amount = document.querySelector("#amount").value ? Number(document.querySelector("#amount").value).toLocaleString("id-ID") : "[nominal]";
  const order = document.querySelector("#order").value.trim() || "-";
  return `halo admin aurier store, aku sudah transfer ya.\n\nNama pengirim: ${sender}\nMetode bayar: ${method}\nNominal: Rp${amount}\nPesanan: ${order}\n\nMohon dicek ya, terima kasih.`;
}
form.addEventListener("input", () => { preview.textContent = makeMessage(); });
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (WHATSAPP_ADMIN.includes("x")) {
    alert("Nomor WhatsApp admin belum diatur. Edit WHATSAPP_ADMIN di file script.js terlebih dahulu.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(makeMessage())}`, "_blank");
});
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}
document.querySelector("#year").textContent = new Date().getFullYear();