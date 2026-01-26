function validate() {
    var username = document.getElementById("username").value.trim();
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;

    if (username === "") {
        alert("Username cannot be empty");
        return false;
    }

    if (email === "") {
        alert("Email cannot be empty");
        return false;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters");
        return false;
    }


    alert("Form submitted successfully!");
    return true;
}
