// Get the form
const form = document.getElementById("contactForm");

// Add submit event
form.addEventListener("submit", function (event) {

    // Stop form from submitting
    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    // Get error spans
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");
    let messageError = document.getElementById("messageError");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    // ---------------- Name Validation ----------------
    if (name === "") {
        nameError.textContent = "Name cannot be empty.";
        isValid = false;
    }

    // ---------------- Email Validation ----------------
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email cannot be empty.";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address.";
        isValid = false;
    }

    // ---------------- Phone Validation ----------------
    let phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        phoneError.textContent = "Phone number cannot be empty.";
        isValid = false;
    }
    else if (!phonePattern.test(phone)) {
        phoneError.textContent = "Phone number must contain exactly 10 digits.";
        isValid = false;
    }

    // ---------------- Message Validation ----------------
    if (message === "") {
        messageError.textContent = "Message cannot be empty.";
        isValid = false;
    }
    else if (message.length < 20) {
        messageError.textContent = "Message must contain at least 20 characters.";
        isValid = false;
    }

    // ---------------- Success ----------------
    if (isValid) {
        alert("Message Sent Successfully!");
        form.reset();
    }

});