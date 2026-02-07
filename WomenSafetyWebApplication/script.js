function validation() {
    // Get form values
    var name = document.querySelector('.name').value.trim();
    var email = document.querySelector('.email').value.trim();
    var mobile = document.querySelector('.mobile').value.trim();
    var message = document.querySelector('.message').value.trim();
    var output = document.querySelector('.out');

    // Regular expression patterns
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    var mobilePattern = /^[0-9]{10}$/;

    // Validation checks
    if (name === "") {
        output.textContent = "Please enter your name.";
        return false;
    }
    if (email === "") {
        output.textContent = "Please enter your email.";
        return false;
    }
    if (!emailPattern.test(email)) {
        output.textContent = "Please enter a valid email address.";
        return false;
    }
    if (mobile === "") {
        output.textContent = "Please enter your phone number.";
        return false;
    }
    if (!mobilePattern.test(mobile)) {
        output.textContent = "Please enter a valid 10-digit phone number.";
        return false;
    }
    if (message === "") {
        output.textContent = "Please enter your complaint.";
        return false;
    }

    // If all validations pass
    output.textContent = "Form submitted successfully!";
    return true;
}
