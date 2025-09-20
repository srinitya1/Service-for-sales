function page1button() {
    window.location.href = "login.html";
}
function page2button() {
    window.location.href = "signup.html";
}

function showAbout() {
    // Hide the Contact Us section
    document.getElementById("contact").style.display = "none";
    // Show the About section
    document.getElementById("about").style.display = "block";
}

// Function to show the Contact Us section and hide others
function showContact() {
    // Hide the About section
    document.getElementById("about").style.display = "none";
    // Show the Contact Us section
    document.getElementById("contact").style.display = "block";
}
