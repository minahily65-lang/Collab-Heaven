function goBack() {
  document.body.classList.add("page-fade");
  setTimeout(() => {
    window.location.href = "booking-form.html";
  }, 200);
}

/* =========================
   AGREEMENT → BILL PAGE
========================= */
function agreeAndProceed() {

    const checkbox = document.getElementById("agreeCheckbox");

    if (checkbox && !checkbox.checked) {
        alert("⚠ Please accept the agreement before proceeding.");
        return;
    }

    // go to bill page
    window.location.href = "bill.html";
}

/* =========================
   OPTIONAL VALIDATION EXTENSION
========================= */
function validateAgreement() {

    const checkbox = document.getElementById("agreeCheckbox");

    if (!checkbox || !checkbox.checked) {
        alert("⚠ Please accept the agreement before proceeding.");
        return;
    }

    window.location.href = "bill.html";
}