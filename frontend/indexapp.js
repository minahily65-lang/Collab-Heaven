
let isSignup = false;

function toggleForm() {

    const title = document.getElementById("formTitle");
    const button = document.getElementById("authBtn");
    const toggle = document.getElementById("toggleText");
    const confirmPassword = document.getElementById("confirmPassword");

    isSignup = !isSignup;

    if (isSignup) {

        title.innerText = "Sign Up";
        button.innerText = "Create Account";
        toggle.innerText = "Already have an account?";
        confirmPassword.style.display = "block";

    } else {

        title.innerText = "Log In";
        button.innerText = "Sign In";
        toggle.innerText = "Create an account";
        confirmPassword.style.display = "none";
    }
}

function handleAuth(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (isSignup) {

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match");
            return;
        }

        alert("Account created successfully!");

    } else {

        alert("Login successful!");
    }

    // NEXT PAGE REDIRECT
    window.location.href = "info.html";
}