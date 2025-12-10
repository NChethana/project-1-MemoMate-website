
// Register user
function registerUser() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (!user || !pass) {
        alert("All fields required");
        return;
    }

    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);

    alert("Registration successful");
    window.location.href = "index.html";
}

// Login user
function loginUser() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user === localStorage.getItem("username") &&
        pass === localStorage.getItem("password")) 
    {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "notes.html";
    } 
    else {
        alert("Invalid username or password");
    }
}

// Protect Notes page
function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        alert("Please login first");
        window.location.href = "index.html";
    }
}

// Logout
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
