// =============================
// Contact Form Validation
// =============================

// Get Form
const form = document.getElementById("contactForm");

// Form Submit Event
form.addEventListener("submit", function (event) {

    // Prevent Form Submission
    event.preventDefault();

    // Get Input Values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // Error Elements
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let subjectError = document.getElementById("subjectError");
    let messageError = document.getElementById("messageError");

    // Clear Previous Errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    let isValid = true;

    // =============================
    // Name Validation
    // =============================

    if (name === "") {
        nameError.textContent = "Name cannot be empty.";
        isValid = false;
    }

    // =============================
    // Email Validation
    // =============================

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Email cannot be empty.";
        isValid = false;

    }
    else if (!emailPattern.test(email)) {

        emailError.textContent = "Enter a valid Email Address.";
        isValid = false;

    }

    // =============================
    // Subject Validation
    // =============================

    if (subject === "") {

        subjectError.textContent = "Subject cannot be empty.";
        isValid = false;

    }
    else if (subject.length < 5) {

        subjectError.textContent = "Subject must contain at least 5 characters.";
        isValid = false;

    }

    // =============================
    // Message Validation
    // =============================

    if (message === "") {

        messageError.textContent = "Message cannot be empty.";
        isValid = false;

    }
    else if (message.length < 20) {

        messageError.textContent = "Message must contain at least 20 characters.";
        isValid = false;

    }

    // =============================
    // Success Message
    // =============================

    if (isValid) {

        alert("Message Sent Successfully!");

        form.reset();

    }

});