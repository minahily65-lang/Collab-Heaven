
function goToAbout() {
  pageTransition("about.html");
}

/* =========================
   NAVIGATION → BOOKING PAGE
========================= */
function goToBooking() {
  pageTransition("booking.html");
}

/* =========================
   PAGE TRANSITION EFFECT
========================= */
function pageTransition(page) {
  document.body.classList.add("page-fade");

  setTimeout(() => {
    window.location.href = page;
  }, 250);
}

/* =========================
   CLICK ANIMATION
========================= */
function clickAnim(btn) {
  if (!btn) return;

  btn.classList.add("btn-click");

  setTimeout(() => {
    btn.classList.remove("btn-click");
  }, 200);
}