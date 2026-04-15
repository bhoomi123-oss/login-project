function validateLogin() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        document.getElementById("message").innerText = "Login Successful!";
        return false;
    } else {
        document.getElementById("message").innerText = "Invalid Credentials!";
        return false;
    }
}