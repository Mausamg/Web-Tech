function validate() {
    var username = document.getElementById("username").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;

    // Error elements
    var userError = document.getElementById("user-error");
    var emailError = document.getElementById("email-error");
    var passwordError = document.getElementById("password-error");

    // Clear previous errors
    userError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";

    var isValid = true;

    // Username validation
    if (username === "") {
        userError.innerText = "Username cannot be empty";
        isValid = false;
    } else if (username.length < 8) {
        userError.innerText = "Username must be at least 8 characters";
        isValid = false;
    }

    // Email validation
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.innerText = "Email cannot be empty";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.innerText = "Invalid email format";
        isValid = false;
    }

    // Password validation
    if (password === "") {
        passwordError.innerText = "Password cannot be empty";
        isValid = false;
    } else if (password.length < 8) {
        passwordError.innerText = "Password must be at least 8 characters";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
    }

    return isValid;
}
