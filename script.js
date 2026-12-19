document.addEventListener("DOMContentLoaded", () => {
  // Set current year dynamically
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Generate Scan-to-Call QR Codes
  function initQRCodes() {
    if (typeof QRCode === "undefined") {
      setTimeout(initQRCodes, 150);
      return;
    }

    const primaryContainer = document.getElementById("qr-primary");
    const secondaryContainer = document.getElementById("qr-secondary");

    if (primaryContainer && !primaryContainer.hasChildNodes()) {
      new QRCode(primaryContainer, {
        text: "tel:+919869478646",
        width: 136,
        height: 136,
        colorDark: "#0F223D",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
      });
    }

    if (secondaryContainer && !secondaryContainer.hasChildNodes()) {
      new QRCode(secondaryContainer, {
        text: "tel:+919769498646",
        width: 136,
        height: 136,
        colorDark: "#0F223D",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
      });
    }
  }
  initQRCodes();

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  // Save Contact (.vcf) Generator
  const saveVcardBtn = document.getElementById("saveVcardBtn");
  if (saveVcardBtn) {
    saveVcardBtn.addEventListener("click", () => {
      const vcardLines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Kapadia;Dhanesh;D.;Dr.;",
        "FN:Dr. Dhanesh D. Kapadia",
        "ORG:Raj Dental Clinic / Dr. Kapadia's Dental Clinic",
        "TITLE:Dental Surgeon (Since 1985)",
        "TEL;TYPE=CELL,VOICE:+919869478646",
        "TEL;TYPE=CELL,VOICE:+919769498646",
        "EMAIL;TYPE=WORK,INTERNET:drdhaneshk@gmail.com",
        "ADR;TYPE=WORK:;;Girija Bhavan, Opp. Vaibhav Hotel, Sahar Road, Andheri (E);Mumbai;MH;400069;India",
        "NOTE:B.D.S., MUHS (Mumbai) Regd. No. A-2929 | Clinics:\n1) Raj Dental Clinic - Andheri (E), Mumbai 400 069 (Mon-Sat 10:30 AM-1 PM & 6 PM-9:30 PM | Sun 11 AM-1 PM)\n2) Dr. Kapadia's Dental Clinic - Andheri (W), Mumbai 400 058 (Mon-Sat 11 AM-8 PM)\n3) Dr. Dhanesh Kapadia's Dental Clinic - Chira Bazar, Mumbai 400 002 (Mon-Sat 2 PM-4 PM)",
        "END:VCARD"
      ];
      const blob = new Blob([vcardLines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Dr-Dhanesh-D-Kapadia.vcf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast("Contact card (.vcf) downloaded!");
    });
  }

  // Share Digital Card
  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: "Dr. Dhanesh D. Kapadia | Dental Surgeon",
        text: "Dr. Dhanesh D. Kapadia (Dental Surgeon, Since 1985) — Call +91-986-947-8646 / +91-976-949-8646",
        url: window.location.href
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          // User cancelled share
        }
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showToast("Website link copied to clipboard!");
        } catch (err) {
          showToast("Copy the link from your browser address bar.");
        }
      } else {
        showToast("Copy the link from your browser address bar.");
      }
    });
  }

  // Print / Save PDF
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
});
