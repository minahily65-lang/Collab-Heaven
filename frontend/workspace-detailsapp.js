
function loadWorkspaceDetails() {
  const title = localStorage.getItem("workspaceTitle");
  const image = localStorage.getItem("workspaceImage");
  const location = localStorage.getItem("workspaceLocation");
  const price = localStorage.getItem("workspacePrice");

  // Set values in HTML
  document.getElementById("workspaceTitle").innerText = title || "Workspace";
  document.getElementById("workspaceImage").src = image || "";
  document.getElementById("workspaceAddress").innerText = location || "Location not available";
  document.getElementById("workspacePrice").innerText = price || "N/A";
}

// ==========================
// GET PRICE (used in button)
// ==========================
function getWorkspacePrice() {
  return localStorage.getItem("workspacePrice") || "N/A";
}

// ==========================
// BACK BUTTON
// ==========================
function goBack() {
  window.history.back();
}

// ==========================
// GO TO AGREEMENT PAGE
// ==========================
function goToBookingForm(title, location, price) {

  // Store again to ensure consistency
  localStorage.setItem("bookingWorkspaceTitle", title);
  localStorage.setItem("bookingWorkspaceLocation", location);
  localStorage.setItem("bookingWorkspacePrice", price);

  // Redirect to agreement page
  window.location.href = "agreement.html";
}