function goBack() {
  window.location.href = "agreement.html";
}

/* =========================
   CONFIRM BOOKING
========================= */
function confirmBooking() {
  alert("Booking Confirmed Successfully ✅");
}

/* =========================
   LOAD EVERYTHING ON PAGE
========================= */
window.onload = function () {

  /* =========================
     GET DATA FROM STORAGE
  ========================= */
  const booking = JSON.parse(localStorage.getItem("bookingData"));
  const workspace = JSON.parse(localStorage.getItem("selectedWorkspace"));

  if (!booking) {
    alert("No booking data found!");
    return;
  }

  /* =========================
     WORKSPACE INFO
  ========================= */
  if (workspace) {
    document.getElementById("workspaceName").innerText =
      workspace.name || "Workspace";

    document.getElementById("workspaceLocation").innerText =
      workspace.location || "Location not set";

    document.getElementById("workspaceImage").src =
      workspace.image || "images/floor1.jpg";

    // FACILITIES (ONLY SELECTED ONES)
    const facilityList = document.getElementById("facilityList");
    if (facilityList) {
      facilityList.innerHTML = "";

      (workspace.facilities || []).forEach(facility => {
        const li = document.createElement("li");
        li.innerText = facility;
        facilityList.appendChild(li);
      });
    }
  }

  /* =========================
     BOOKING DETAILS
  ========================= */
  document.getElementById("startDate").innerText = booking.arrival;
  document.getElementById("endDate").innerText = booking.departure;
  document.getElementById("startTime").innerText = booking.startTime;
  document.getElementById("endTime").innerText = booking.endTime;

  const days = calculateDays(booking.arrival, booking.departure);
  document.getElementById("days").innerText = days;

  /* =========================
     EXTRA REQUIREMENTS LOGIC
  ========================= */
  const extraText = booking.extra || "";

  const extraCost = calculateExtraCost(extraText);

  document.getElementById("extraReq").innerText =
    extraText ? extraText : "No extra requirements";

  document.getElementById("extraCost").innerText = extraCost;

  /* =========================
     TOTAL PRICE CALCULATION
  ========================= */
  const basePrice = days * 2000;
  const total = basePrice + extraCost;

  document.getElementById("totalPrice").innerText = total;
};

/* =========================
   PDF DOWNLOAD (FIXED & STABLE)
========================= */
function generatePDF() {

  const element = document.getElementById("billContent");

  const opt = {
    margin: 0.3,
    filename: "Collab-Haven-Bill.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: { scale: 3, useCORS: true },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf().from(element).set(opt).save();
}

/* =========================
   CALCULATE DAYS
========================= */
function calculateDays(start, end) {
  let s = new Date(start);
  let e = new Date(end);

  let diff = (e - s) / (1000 * 60 * 60 * 24);

  return diff > 0 ? diff : 1;
}

/* =========================
   EXTRA COST LOGIC (SMART)
========================= */
function calculateExtraCost(text) {

  if (!text) return 0;

  const t = text.toLowerCase().trim();

  const noList = ["no", "none", "no extra", "nothing", "nil", "na", "nope"];

  // FREE CONDITION
  if (noList.some(word => t.includes(word))) {
    return 0;
  }

  // ANY REAL REQUEST → CHARGE
  return 1000;
}