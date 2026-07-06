function isTextOnly(value) {
  return /^[A-Za-z\s]+$/.test(value);
}

function isNumberOnly(value) {
  return /^[0-9]+$/.test(value);
}

/* =========================
   MAIN VALIDATION
========================= */
function validateBookingForm(event) {
  event.preventDefault();

  const form = document.querySelector(".booking-form");
  const inputs = form.querySelectorAll("input, textarea, select");

  let isValid = true;

  // EMPTY CHECK
  inputs.forEach(input => {
    if (input.value.trim() === "") {
      isValid = false;
      input.style.border = "2px solid red";
    } else {
      input.style.border = "1px solid #ddd";
    }
  });

  if (!isValid) {
    alert("⚠ Please fill all required fields!");
    return;
  }

  // VALUES
  const firstName = form.querySelector("#firstName").value.trim();
  const lastName = form.querySelector("#lastName").value.trim();
  const phone = form.querySelector("#phone").value.trim();
  const altPhone = form.querySelector("#altPhone").value.trim();
  const region = form.querySelector("#region").value.trim();
  const city = form.querySelector("#city").value.trim();
  const people = form.querySelector("#people").value;

  const arrival = form.querySelector("#arrival").value;
  const departure = form.querySelector("#departure").value;
  const startTime = form.querySelector("#startTime").value;
  const endTime = form.querySelector("#endTime").value;

  // VALIDATIONS
  if (!isTextOnly(firstName) || !isTextOnly(lastName)) {
    alert("⚠ Name must contain only letters!");
    return;
  }

  if (!isTextOnly(region) || !isTextOnly(city)) {
    alert("⚠ Region/City must contain only letters!");
    return;
  }

  if (!isNumberOnly(phone) || !isNumberOnly(altPhone)) {
    alert("⚠ Phone numbers must contain only digits!");
    return;
  }

  if (!isNumberOnly(people)) {
    alert("⚠ Number of people must be numeric!");
    return;
  }

  if (arrival > departure) {
    alert("⚠ Invalid date range!");
    return;
  }

  if (startTime >= endTime) {
    alert("⚠ Invalid time range!");
    return;
  }

  // SUCCESS
  alert("✅ Booking validated successfully!");

  // REDIRECT
  window.location.href = "agreement.html";
}