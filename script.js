// Data for each evaluation form
const forms = {
  dsa: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLSc5I4N-7YOZR-8kHqhhnpBUHKKXIrTzs9kWDTc2G5fayZhKeg/viewform",
    qrTarget: "qr-dsa",
  },
  mobile: {
    url: "https://docs.google.com/forms/d/e/1FAIpQLSdFe8yYYqqdZFdB2EnoNpsJMNoDiDK4FPqq3k-KPbIG9KSztA/viewform",
    qrTarget: "qr-mobile",
  },
};

// Generate all QR codes once on load (kept in DOM, toggled by dropdown)
function renderQRCodes() {
  Object.values(forms).forEach((form) => {
    const el = document.getElementById(form.qrTarget);
    if (!el || el.dataset.rendered) return;
    new QRCode(el, {
      text: form.url,
      width: 200,
      height: 200,
      colorDark: "#1c2a2f",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H,
    });
    el.dataset.rendered = "true";
  });
}

// Show only the selected card ("all" shows both)
function applySelection(value) {
  const cardDsa = document.getElementById("card-dsa");
  const cardMobile = document.getElementById("card-mobile");

  if (value === "all") {
    cardDsa.hidden = false;
    cardMobile.hidden = false;
  } else if (value === "dsa") {
    cardDsa.hidden = false;
    cardMobile.hidden = true;
  } else if (value === "mobile") {
    cardDsa.hidden = true;
    cardMobile.hidden = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderQRCodes();

  const select = document.getElementById("section-select");
  applySelection(select.value);

  select.addEventListener("change", (e) => {
    applySelection(e.target.value);
  });
});
