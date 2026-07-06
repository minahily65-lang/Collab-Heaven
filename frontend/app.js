let isLogin = true;

/* =========================
   TOGGLE LOGIN / SIGNUP
========================= */
function toggleForm() {
  isLogin = !isLogin;

  const title = document.getElementById("formTitle");
  const confirmPassword = document.getElementById("confirmPassword");
  const authBtn = document.getElementById("authBtn");
  const toggleText = document.getElementById("toggleText");

  if (isLogin) {
    if (title) title.innerText = "Log In";
    if (authBtn) authBtn.innerText = "Sign In";
    if (confirmPassword) confirmPassword.style.display = "none";
    if (toggleText) toggleText.innerText = "Create an account";
  } else {
    if (title) title.innerText = "Sign Up";
    if (authBtn) authBtn.innerText = "Sign Up";
    if (confirmPassword) confirmPassword.style.display = "block";
    if (toggleText) toggleText.innerText = "Already have an account? Sign In";
  }
}

/* =========================
   AUTH HANDLER (LOGIN + SIGNUP)
========================= */
function handleAuth(event) {
  event.preventDefault();

  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;
  const confirmPassword = document.getElementById("confirmPassword")?.value;

  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  /* =========================
     SIGN UP MODE
  ========================= */
  if (!isLogin) {

    if (!confirmPassword) {
      alert("Please confirm your password");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    // Save dummy user (optional)
    localStorage.setItem("userEmail", email);

    alert("Account Created Successfully 🎉");
    pageTransition("info.html");
    return;
  }

  /* =========================
     LOGIN MODE
  ========================= */

  // Dummy login success
  localStorage.setItem("userEmail", email);

  alert("Login Successful 🚀");
  pageTransition("info.html");
}

/* =========================
   NAVIGATION
========================= */
function goToAbout() {
  pageTransition("about.html");
}

function goToBooking() {
  pageTransition("booking.html");
}

/* =========================
   PAGE TRANSITION
========================= */
function pageTransition(page) {
  document.body.classList.add("page-fade");

  setTimeout(() => {
    window.location.href = page;
  }, 300);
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

/* =========================
   WORKSPACE LIST
========================= */
function toggleWorkspaces() {
  const section = document.getElementById("workspaceSection");
  if (!section) return;

  section.classList.toggle("hidden");
  section.style.animation = "slideDown 0.6s ease";
}

/* =========================
   OPEN WORKSPACE
========================= */
function openWorkspace(image, title, location) {
  localStorage.setItem("workspaceImage", image);
  localStorage.setItem("workspaceTitle", title);
  localStorage.setItem("workspaceLocation", location);

  pageTransition("workspace-details.html");
}

/* =========================
   PRICE LOGIC
========================= */
function getWorkspacePrice() {
  const title = localStorage.getItem("workspaceTitle") || "";

  if (title.includes("Cabin")) return 2000;
  if (title.includes("Floor")) return 15000;
  if (title.includes("Hall")) return 9000;
  if (title.includes("Room")) return 6500;

  return 1000;
}

/* =========================
   LOAD WORKSPACE DETAILS
========================= */
function loadWorkspaceDetails() {
  const img = document.getElementById("workspaceImage");
  const title = document.getElementById("workspaceTitle");
  const address = document.getElementById("workspaceAddress");
  const price = document.getElementById("workspacePrice");

  const storedImage = localStorage.getItem("workspaceImage");
  const storedTitle = localStorage.getItem("workspaceTitle");
  const storedLocation = localStorage.getItem("workspaceLocation");

  if (img && storedImage) img.src = "images/" + storedImage;
  if (title) title.innerText = storedTitle || "Workspace";
  if (address) address.innerText = storedLocation || "Location not available";

  if (price) price.innerText = `Rs. ${getWorkspacePrice()} / hour`;
}

/* =========================
   GO TO BOOKING FORM
========================= */
function goToBookingForm(name, location, price) {
  localStorage.setItem("workspaceName", name);
  localStorage.setItem("workspaceLocation", location);
  localStorage.setItem("workspacePrice", price);

  pageTransition("agreement.html");
}

/* =========================
   AGREEMENT CHECKBOX
========================= */
function toggleAgreeBtn() {
  const checkbox = document.getElementById("agreeCheckbox");
  const btn = document.getElementById("agreeBtn");

  if (!checkbox || !btn) return;

  btn.disabled = !checkbox.checked;
}

/* =========================
   AGREEMENT → BOOKING
========================= */
function proceedToPayment() {
  const checkbox = document.getElementById("agreeCheckbox");

  if (!checkbox || !checkbox.checked) {
    alert("Please accept the agreement first.");
    return;
  }

  localStorage.setItem("agreementAccepted", "true");

  pageTransition("booking-form.html");
}

/* =========================
   FIX: MISSING FUNCTION
========================= */
function openAgreementPage() {
  pageTransition("agreement.html");
}

/* =========================
   BOOKING SUBMIT
========================= */
function submitBooking(e) {
  e.preventDefault();

  const basePrice = parseInt(localStorage.getItem("workspacePrice")) || 0;
  const extra = parseInt(document.getElementById("extraFacility")?.value) || 0;

  const total = basePrice + extra;

  localStorage.setItem("totalPrice", total);

  showRules();
}

/* =========================
   RULES CONFIRM
========================= */
function showRules() {
  const agree = confirm(
    "WORKSPACE RULES:\n\n" +
    "✔ No pets\n" +
    "✔ No parties\n" +
    "✔ No damage allowed\n" +
    "✔ 40% advance required\n\n" +
    "Do you agree?"
  );

  if (agree) {
    showFinalBill();
  }
}

/* =========================
   FINAL BILL
========================= */
function showFinalBill() {
  const total = localStorage.getItem("totalPrice") || 0;

  alert("Booking Confirmed ✅\nTotal: Rs. " + total);

  localStorage.clear();

  pageTransition("booking.html");
}

/* =========================
   BACK BUTTON
========================= */
function goBack() {
  history.back();
}

/* =========================
   AUTO LOAD
========================= */
window.addEventListener("DOMContentLoaded", () => {

  const nameField = document.getElementById("workspaceName");
  const locationField = document.getElementById("workspaceLocation");
  const priceField = document.getElementById("workspacePrice");

  if (nameField) nameField.value = localStorage.getItem("workspaceName") || "";
  if (locationField) locationField.value = localStorage.getItem("workspaceLocation") || "";
  if (priceField) priceField.value = localStorage.getItem("workspacePrice") || "";

  if (document.getElementById("workspaceImage")) {
    loadWorkspaceDetails();
  }
});