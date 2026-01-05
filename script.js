// Getting references to form input fields
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone-number");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const showPasswords = document.getElementById("show-passwords"); // checkbox

//  Getting references to validation message elements (error/success)
const usernameError = document.getElementById("username-error");
const usernameSuccess = document.getElementById("username-success");

const emailError = document.getElementById("email-error");
const emailSuccess = document.getElementById("email-success");

const phnoError = document.getElementById("phno-error");
const phnoSuccess = document.getElementById("phno-success");

const passwordError = document.getElementById("password-error");
const passwordSuccess = document.getElementById("password-success");

const conpassError = document.getElementById("conpass-error");
const conpassSuccess = document.getElementById("conpass-success");

//  Getting references to individual password requirement <li> elements
const rules = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    num: document.getElementById("num"),
    special: document.getElementById("special")
};

// Username validation
function validateUsername() {
    const value = username.value.trim(); // remove extra spaces
    const regex = /^[a-zA-Z0-9_]{3,20}$/; // only letters, numbers, underscores, length 3–20

    if (regex.test(value)) {
        //  Valid
        username.classList.add("valid");
        username.classList.remove("invalid");
        usernameSuccess.style.display = "block";
        usernameError.style.display = "none";
    } else {
        // Invalid
        username.classList.add("invalid");
        username.classList.remove("valid");
        usernameSuccess.style.display = "none";
        usernameError.style.display = "block";
    }
}

// Email validation
function validateEmail() {
    const value = email.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email pattern

    if (regex.test(value)) {
        email.classList.add("valid");
        email.classList.remove("invalid");
        emailSuccess.style.display = "block";
        emailError.style.display = "none";
    } else {
        email.classList.add("invalid");
        email.classList.remove("valid");
        emailSuccess.style.display = "none";
        emailError.style.display = "block";
    }
}

// Phone Number validation
function validatePhone() {
    const value = phone.value.trim();
    const regex = /^[6-9]\d{9}$/; // Indian 10-digit mobile number starting with 6-9

    if (regex.test(value)) {
        phone.classList.add("valid");
        phone.classList.remove("invalid");
        phnoSuccess.style.display = "block";
        phnoError.style.display = "none";
    } else {
        phone.classList.add("invalid");
        phone.classList.remove("valid");
        phnoSuccess.style.display = "none";
        phnoError.style.display = "block";
    }
}

// Password validation(with rules)
function validatePassword() {
    const value = password.value;

    // Check all password rules
    const validations = {
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        num: /[0-9]/.test(value),
        special: /[!@#$%^&*]/.test(value)
    };

    let allValid = true;

    // Loop through all rules and update their appearance
    for (let key in validations) {
        const valid = validations[key];
        rules[key].classList.toggle("valid", valid);     // green if valid
        rules[key].classList.toggle("invalid", !valid);  // red if invalid
        if (!valid) allValid = false; // track overall validity
    }

    // Show success or error message
    if (allValid) {
        password.classList.add("valid");
        password.classList.remove("invalid");
        passwordSuccess.style.display = "block";
        passwordError.style.display = "none";
    } else {
        password.classList.add("invalid");
        password.classList.remove("valid");
        passwordSuccess.style.display = "none";
        passwordError.style.display = "block";
    }

    validateConfirmPassword(); // Update match if password changed
}

// Confirm password match
function validateConfirmPassword() {
    const match = password.value === confirmPassword.value && password.value !== "";

    if (match) {
        confirmPassword.classList.add("valid");
        confirmPassword.classList.remove("invalid");
        conpassSuccess.style.display = "block";
        conpassError.style.display = "none";
    } else {
        confirmPassword.classList.add("invalid");
        confirmPassword.classList.remove("valid");
        conpassSuccess.style.display = "none";
        conpassError.style.display = "block";
    }
}

// Show&Hide password toggle
function togglePasswords() {
    // If checkbox is checked, show as text; otherwise, hide
    const type = showPasswords.checked ? "text" : "password";
    password.type = type;
    confirmPassword.type = type;
}

// Event Listeners
username.addEventListener("input", validateUsername);         // Runs while typing
email.addEventListener("input", validateEmail);
phone.addEventListener("input", validatePhone);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);
showPasswords.addEventListener("change", togglePasswords);    // Runs when checkbox toggled