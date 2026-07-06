
function pageTransition(page) {
  document.body.classList.add("page-fade");

  setTimeout(() => {
    window.location.href = page;
  }, 250);
}

/* =========================
   GO BACK TO INFO PAGE
========================= */
function goBackToInfo() {
  pageTransition("info.html");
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